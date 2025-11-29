import { useState } from "react"
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet"
import "leaflet/dist/leaflet.css"
import heroImage from "../assets/hero.jpg"
import image from "../assets/image.jpg"
import image1 from "../assets/image1.jpg"
import image5 from "../assets/image5.jpg"
import image3 from "../assets/image3.jpg"
import image4 from "../assets/image4.jpg"
import InfiniteScroll from "../components/InfiniteScroll"

export default function Home() {
  return (
    <div className="text-center mt-8">
      <div className="top-0">
        <img
          src={heroImage}
          alt="Smart Farming"
          className="w-full h-full object-cover top-0"
        />
      </div>

      {/* Slogan */}
      <div className="absolute top-52 left-0 w-full h-[500px] flex flex-col items-center justify-center text-white text-center px-4">
        <h1 className="text-2xl md:text-4xl font-bold mb-2 drop-shadow-lg">
          "Growing Greatness from the Ground up" <br />
          Hi Chirag and Chiransh !
        </h1>
        <h2 className="text-lg md:text-2xl mb-1 drop-shadow-md">
          Anyone can farm, not everyone can be a farmer
        </h2>
        <p className="text-base md:text-lg italic drop-shadow">
          Agriculture is not just growing a crop — it's cultivating a way of life.
        </p>
      </div>

      <h1 className="mt-4 text-lg text-gray-600">
        <strong>Trusted By</strong>
      </h1>
      <br />
      <br />

      <InfiniteScroll />

      <section className="flex flex-col md:flex-row items-center justify-center gap-10 px-6 py-12 bg-white">
        <div className="relative">
          <img
            src={image1}
            alt="Farmer"
            className="rounded-xl w-64 h-auto object-cover shadow-lg"
          />
          <img
            src={image}
            alt="Another Farmer"
            className="rounded-xl w-40 h-auto object-cover shadow-lg absolute -bottom-6 -left-6 border-4 border-white"
          />
        </div>

        <div className="max-w-md text-center md:text-left">
          <h2 className="text-2xl md:text-3xl font-bold text-green-700 mb-4">
            Why Choose Us?
          </h2>
          <p className="text-gray-700">
            <strong>
              Krishi is designed with a farmer-first approach, offering all
              essential services like smart farming tools, expert advice,
              booking of vehicles/equipment, and a B2B store in one easy-to-use
              platform. It’s simple, reliable, and accessible even in rural
              areas with low internet. We help farmers connect directly with
              buyers, eliminate middlemen, and ensure better pricing and
              transparency. Our platform is trusted by both farmers and buyers
              for its convenience, support, and real-world impact.
            </strong>
          </p>
        </div>
      </section>

      <section className="bg-white py-12 px-4 md:px-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">

          <div className="flex flex-col items-center">
            <img
              src={image5}
              alt="Farmer 1"
              className="w-64 h-80 object-cover rounded-xl shadow-lg mb-4"
            />
            <p className="text-gray-700">
              <strong>Lorem Ipsum is simply dummy</strong> text of the printing and typesetting industry.
            </p>
          </div>

          <div className="flex flex-col items-center">
            <img
              src={image3}
              alt="Farmer 1"
              className="w-64 h-80 object-cover rounded-xl shadow-lg mb-4"
            />
            <p className="text-gray-700">
              <strong>Lorem Ipsum is simply dummy</strong> text of the printing and typesetting industry.
            </p>
          </div>

          <div className="flex flex-col items-center">
            <img
              src={image4}
              alt="Farmer 2"
              className="w-64 h-80 object-cover rounded-xl shadow-lg mb-4"
            />
            <p className="text-gray-700">
              <strong>Lorem Ipsum is simply dummy</strong> text of the printing and typesetting industry.
            </p>
          </div>

        </div>
      </section>

      {/* Leaflet Map */}
      <div className="my-12 px-6">
        <h2 className="text-2xl font-bold text-green-700 mb-4">Our Location</h2>

        <MapContainer
          center={[20.5937, 78.9629]} // Centered on India
          zoom={5}
          style={{ height: "500px", width: "100%" }}
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          />
          <Marker position={[20.5937, 78.9629]}>
            <Popup>
              Krishi Headquarters <br /> Serving farmers nationwide.
            </Popup>
          </Marker>
        </MapContainer>
      </div>
    </div>
  )
}
