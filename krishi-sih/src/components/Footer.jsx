import React from 'react'

const Footer = () => {
  return (
    <div>
      <section className="bg-yellow-50 p-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">

          {/* Left Column - Links */}
          <div>
            <h2 className="text-2xl font-bold mb-4 text-black">Our Links</h2>
            <ul className="space-y-4 text-lg text-black">
              <li><a href="#" className="hover:underline">About us</a></li>
              <li><a href="#" className="hover:underline">Contact us</a></li>
              <li><a href="#" className="hover:underline">Services</a></li>
              <li><a href="#" className="hover:underline">Faq</a></li>
            </ul>
          </div>

          {/* Right Column - Newsletter */}
          <div>
            <h2 className="text-2xl font-bold mb-4 text-black">Newsletter</h2>
            <p className="mb-4 text-lg text-black">Receive news straight to your inbox.</p>
            <form className="flex flex-col sm:flex-row items-center gap-3">
              <input
                type="email"
                placeholder="Your Email"
                className="w-full sm:w-auto px-4 py-2 rounded bg-gray-200 text-black border border-gray-300 focus:outline-none"
              />
              <button
                type="submit"
                className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded"
              >
                Send
              </button>
            </form>
          </div>
        </div>

        {/* Footer Bottom Text */}
        <div className="mt-8 text-center text-black text-sm flex justify-center items-center gap-2">
          <span>©</span> <span>All Rights Reserved</span>
        </div>
      </section>
    </div>
  )
}

export default Footer
