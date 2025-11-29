import React from 'react';
import Weather from './Weather';
import CropRecommendation from './CropRecomendation';
import SoilHealth from './SoilHealthPage';
import IrrigationScheduler from './IrrigationSchedular';

const SmartFarming = () => {
  return (
    <section className="bg-white py-12 px-4 md:px-16">
      {/* Page Title */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-green-700">Smart Farming Dashboard</h1>
        <p className="text-gray-600 mt-2">Empowering agriculture with technology-driven insights</p>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Weather Monitoring */}
        <div className="bg-green-50 p-6 rounded-lg shadow">
          <h2 className="text-2xl font-semibold text-green-800 mb-4">Weather Monitoring</h2>
          <ul className="list-disc list-inside text-gray-700">
            <li>🌤️ Temperature: 28°C</li>
            <li>💧 Humidity: 65%</li>
            <li>🌬️ Wind Speed: 12 km/h</li>
            <li>🌧️ Rainfall: 5 mm</li>
          </ul>
            <button><Weather/></button>
        </div>

       

        {/* Soil Health */}
        <div className="bg-green-50 p-6 rounded-lg shadow">
          <h2 className="text-2xl font-semibold text-green-800 mb-4">Soil Health</h2>
          <ul className="list-disc list-inside text-gray-700">
            <li>🧪 Nitrogen: 45 mg/kg</li>
            <li>🧪 Phosphorus: 30 mg/kg</li>
            <li>🧪 Potassium: 50 mg/kg</li>
            <li>🌡️ Soil Temperature: 22°C</li>
          </ul>
            <button><SoilHealth/></button>
        </div>

      {/* Crop Recommendation */}
        <div className="bg-green-50 p-6 rounded-lg shadow">
          <h2 className="text-2xl font-semibold text-green-800 mb-4">Crop Recommendation</h2>
          <ul className="list-disc list-inside text-gray-700">
            <li>🌾 Suitable Crops: Wheat, Barley, Mustard</li>
            <li>🧪 Soil pH: 6.5</li>
            <li>🌱 Soil Type: Loamy</li>
            <li>💧 Moisture Level: Optimal</li>
          </ul>
            <button><CropRecommendation/></button>
        </div>

        {/* Irrigation Scheduler */}
        <div className="bg-green-50 p-6 rounded-lg shadow">
          <h2 className="text-2xl font-semibold text-green-800 mb-4">Irrigation Scheduler</h2>
          <ul className="list-disc list-inside text-gray-700">
            <li>💧 Next Irrigation: In 2 days</li>
            <li>🕒 Duration: 3 hours</li>
            <li>📍 Field Zone: North-East Sector</li>
            <li>📅 Last Irrigation: 3 days ago</li>
          </ul>
             <button><IrrigationScheduler/></button>
        </div>
      </div>
    </section>
  );
};

export default SmartFarming;