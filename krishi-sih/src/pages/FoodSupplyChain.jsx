import food from '../assets/fsd1.jpeg'

export default function FoodSupplyChain() {
  return <>
  <section className="bg-amber-50 min-h-screen">
  {/* Header */}


  {/* Main Title Section */}
  <div className="text-center py-10">
    <h1 className="text-2xl font-bold text-gray-900">Food Supply Chain</h1>
    <p className="text-sm text-gray-600 mt-2">Empowering farmers with Direct Market Access & Smart Logistics</p>
  </div>

  {/* Image/Flowchart Section */}
  <div className="flex justify-center px-4 mb-10">
    <img
      src={food}
      alt="Food Supply Chain Flowchart"
      className="rounded-md shadow border"
    />
  </div>

  {/* Feature Cards */}
  <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4 px-4 md:px-0">
  <button onClick={"https://fasalmandi.com/#:~:text=At%20FasalMandi%2C%20we%20are%20committed,middleman%20and%20keeping%20prices%20fair"}>
   
    <div className="bg-white p-4 rounded shadow-sm">
      <h3 className="font-semibold">Direct Farm-to-Market Link</h3>
      <p className="text-sm text-gray-600">Connects farmers directly to markets, cutting middlemen.</p>
    </div>
  
  </button>
    <div className="bg-white p-4 rounded shadow-sm">
      <h3 className="font-semibold">Transparent Pricing System</h3>
      <p className="text-sm text-gray-600">Real-time prices help in fair valuation of produce.</p>
    </div>
    <div className="bg-white p-4 rounded shadow-sm">
      <h3 className="font-semibold">Digital Inventory Tracking</h3>
      <p className="text-sm text-gray-600">Farmers can track available stock from the app itself.</p>
    </div>
    <div className="bg-white p-4 rounded shadow-sm">
      <h3 className="font-semibold">Logistics & Delivery</h3>
      <p className="text-sm text-gray-600">Partnered transporters ensure timely pickup and delivery.</p>
    </div>
    <div className="bg-white p-4 rounded shadow-sm">
      <h3 className="font-semibold">Cold Storage Support</h3>
      <p className="text-sm text-gray-600">Prevent spoilage with smart cold storage partnerships.</p>
    </div>
    <div className="bg-white p-4 rounded shadow-sm">
      <h3 className="font-semibold">Reduced Waste</h3>
      <p className="text-sm text-gray-600">Smart planning reduces wastage and ensures freshness.</p>
    </div>
  </div>

  {/* Call To Action */}
  <div className="bg-green-700 text-white text-center py-8 mt-12">
    <h2 className="text-lg font-bold">Get Started with Krishi</h2>
    <p className="mb-4">List your crops, track delivery, and earn better.</p>
    <div className="flex justify-center gap-4">
      <button className="bg-white text-green-700 font-semibold px-4 py-2 rounded hover:bg-gray-100 transition">
        List Your Produce
      </button>
      <button className="bg-white text-green-700 font-semibold px-4 py-2 rounded hover:bg-gray-100 transition">
        View Inventory
      </button>
    </div>
  </div>
</section>
  </>
}
