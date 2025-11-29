package main

import (
	"encoding/json"
	"flag"
	"log"
	"net/http"
	"sync"
	"time"

	"github.com/gorilla/websocket"
)

type Message struct {
	Type    string          `json:"type"`
	From    string          `json:"from,omitempty"`
	To      string          `json:"to,omitempty"`
	Payload json.RawMessage `json:"payload,omitempty"`
	Room    string          `json:"room,omitempty"`
}

type Client struct {
	id     string
	room   string
	conn   *websocket.Conn
	send   chan Message
	server *Server
}

type Server struct {
	rooms map[string]map[string]*Client
	mu    sync.RWMutex
}

func NewServer() *Server {
	return &Server{
		rooms: make(map[string]map[string]*Client),
	}
}

var upgrader = websocket.Upgrader{
	ReadBufferSize:  1024,
	WriteBufferSize: 1024,
	CheckOrigin: func(r *http.Request) bool {
		return true
	},
}

func (s *Server) handleWs(w http.ResponseWriter, r *http.Request) {
	conn, err := upgrader.Upgrade(w, r, nil)
	if err != nil {
		log.Println("upgrade:", err)
		return
	}

	_, raw, err := conn.ReadMessage()
	if err != nil {
		log.Println("initial read error:", err)
		conn.Close()
		return
	}

	var msg Message
	if err := json.Unmarshal(raw, &msg); err != nil {
		log.Println("invalid initial message:", err)
		conn.Close()
		return
	}
	if msg.Type != "join" || msg.From == "" || msg.Room == "" {
		log.Println("first message must be join with from and room")
		conn.Close()
		return
	}

	client := &Client{
		id:     msg.From,
		room:   msg.Room,
		conn:   conn,
		send:   make(chan Message, 16),
		server: s,
	}

	s.registerClient(client)

	// start writer and reader
	go client.writer()
	client.reader()
}

func (s *Server) registerClient(c *Client) {
	s.mu.Lock()
	if _, ok := s.rooms[c.room]; !ok {
		s.rooms[c.room] = make(map[string]*Client)
	}
	s.rooms[c.room][c.id] = c
	count := len(s.rooms[c.room])
	s.mu.Unlock()

	log.Printf("client %s joined room %s (count=%d)\n", c.id, c.room, count)

	// Broadcast updated peers list to everyone in room
	s.broadcastPeersList(c.room)
}

func (s *Server) broadcastPeersList(room string) {
	s.mu.RLock()
	defer s.mu.RUnlock()
	roomMap, ok := s.rooms[room]
	if !ok {
		return
	}
	for id, client := range roomMap {
		peers := []string{}
		for pid := range roomMap {
			if pid != id {
				peers = append(peers, pid)
			}
		}
		payload, _ := json.Marshal(peers)
		select {
		case client.send <- Message{
			Type:    "peers",
			From:    "server",
			To:      id,
			Payload: payload,
			Room:    room,
		}:
		default:
		}
	}
}

func (s *Server) unregisterClient(c *Client) {
	s.mu.Lock()
	defer s.mu.Unlock()
	if _, ok := s.rooms[c.room]; ok {
		delete(s.rooms[c.room], c.id)
		if len(s.rooms[c.room]) == 0 {
			delete(s.rooms, c.room)
		}
	}
	log.Printf("client %s left room %s\n", c.id, c.room)
	// notify remaining peers with updated lists
	s.broadcastPeersList(c.room)
}

func (c *Client) reader() {
	defer func() {
		c.server.unregisterClient(c)
		c.conn.Close()
		// inform peers that this client left (unnecessary if unregisterClient already broadcasts peers,
		// but keep leave message for backwards compatibility)
		c.broadcastToRoom(Message{Type: "leave", From: c.id, Room: c.room})
	}()

	c.conn.SetReadLimit(1 << 20)
	c.conn.SetReadDeadline(time.Now().Add(60 * time.Second))
	c.conn.SetPongHandler(func(string) error { c.conn.SetReadDeadline(time.Now().Add(60 * time.Second)); return nil })

	for {
		_, raw, err := c.conn.ReadMessage()
		if err != nil {
			if websocket.IsUnexpectedCloseError(err, websocket.CloseGoingAway, websocket.CloseAbnormalClosure) {
				log.Println("read error:", err)
			}
			break
		}
		var msg Message
		if err := json.Unmarshal(raw, &msg); err != nil {
			log.Println("invalid message:", err)
			continue
		}
		msg.From = c.id
		msg.Room = c.room

		switch msg.Type {
		case "offer", "answer", "ice":
			if msg.To != "" {
				c.server.sendToPeer(c.room, msg.To, msg)
			}
		case "leave":
			return
		default:
			c.broadcastToRoom(msg)
		}
	}
}

func (c *Client) writer() {
	ticker := time.NewTicker(30 * time.Second)
	defer func() {
		ticker.Stop()
		c.conn.Close()
	}()

	for {
		select {
		case msg, ok := <-c.send:
			c.conn.SetWriteDeadline(time.Now().Add(10 * time.Second))
			if !ok {
				c.conn.WriteMessage(websocket.CloseMessage, []byte{})
				return
			}
			if err := c.conn.WriteJSON(msg); err != nil {
				log.Println("write error:", err)
				return
			}
		case <-ticker.C:
			c.conn.SetWriteDeadline(time.Now().Add(10 * time.Second))
			if err := c.conn.WriteMessage(websocket.PingMessage, nil); err != nil {
				return
			}
		}
	}
}

func (s *Server) sendToPeer(room, to string, msg Message) {
	s.mu.RLock()
	defer s.mu.RUnlock()
	if clients, ok := s.rooms[room]; ok {
		if peer, ok := clients[to]; ok {
			select {
			case peer.send <- msg:
			default:
				log.Println("peer send channel full, dropping message")
			}
		}
	}
}

func (c *Client) broadcastToRoom(msg Message) {
	c.server.mu.RLock()
	defer c.server.mu.RUnlock()
	if clients, ok := c.server.rooms[c.room]; ok {
		for id, peer := range clients {
			if id == c.id {
				continue
			}
			select {
			case peer.send <- msg:
			default:
				log.Println("peer send channel full, skipping")
			}
		}
	}
}

func main() {
	var addr string
	flag.StringVar(&addr, "addr", ":8080", "http service address")
	flag.Parse()

	server := NewServer()

	http.HandleFunc("/ws", server.handleWs)

	log.Println("Signaling server started on", addr)
	if err := http.ListenAndServe(addr, nil); err != nil {
		log.Fatal("ListenAndServe:", err)
	}
}
