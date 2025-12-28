import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { assets, dummyCarData } from '../assets/assets';
import Loader from '../components/Loader';

const CarDetails = () => {

  const { id } = useParams();
  const navigate = useNavigate();

  const [car, setCar] = useState(null);
  const [loading, setLoading] = useState(true);
  const currency = import.meta.env.VITE_CURRENCY;

  const handelSubmit = async (e) => {
    e.preventDefault();
  }
  

  useEffect(() => {
    // Changed from car.id to car._id to match your data structure
    const selectedCar = dummyCarData.find(
      car => String(car._id) === id
    );

    setCar(selectedCar || null);
    setLoading(false);
  }, [id]);

  if (loading) return <Loader />;
  if (!car) return <p className="mt-20 text-center">Car not found</p>;

  return (
    <div className="px-6 md:px-16 lg:px-24 xl:px-32 mt-16">

      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 mb-6 text-gray-500 cursor-pointer hover:text-gray-700"
      >
        <img src={assets.arrow_icon} alt="back" className="rotate-180 opacity-65 h-5" />
        Back to all cars
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">

        {/* Left */}
        <div className="lg:col-span-2">
          <img
            src={car.image}
            alt={car.brand}
            className="w-full h-auto md:max-h-[400px] object-cover rounded-xl mb-6 shadow-md"
          />

          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold">
                {car.brand} {car.model}
              </h1>
              <p className="text-gray-500 text-lg">
                {car.category} • {car.year}
              </p>
            </div>

            <hr className="border-borderColor my-6" />

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="flex flex-col items-center bg-light p-4 rounded-lg">
                <img src={assets.users_icon} alt="seats" className="h-5 mb-2" onError={(e) => e.target.style.display = 'none'} />
                <p className="text-sm text-gray-600">{car.seating_capacity} Seats</p>
              </div>
              
              <div className="flex flex-col items-center bg-light p-4 rounded-lg">
                <img src={assets.fuel_icon} alt="fuel" className="h-5 mb-2" />
                <p className="text-sm text-gray-600">{car.fuel_type}</p>
              </div>
              
              <div className="flex flex-col items-center bg-light p-4 rounded-lg">
                <img src={assets.car_icon} alt="transmission" className="h-5 mb-2" onError={(e) => e.target.style.display = 'none'} />
                <p className="text-sm text-gray-600">{car.transmission}</p>
              </div>
              
              <div className="flex flex-col items-center bg-light p-4 rounded-lg">
                <img src={assets.location_icon} alt="location" className="h-5 mb-2" onError={(e) => e.target.style.display = 'none'} />
                <p className="text-sm text-gray-600">{car.location}</p>
              </div>
            </div>

            <div>
              <h2 className="text-xl font-medium mb-3">Description</h2>
              <p className="text-gray-500">
                {car.description || `Experience the luxury and comfort of the ${car.brand} ${car.model}. This ${car.category} is perfect for your next journey, offering ${car.seating_capacity} seats and ${car.transmission} transmission for a smooth ride.`}
              </p>
            </div>

            <div>
              <h2 className="text-xl font-medium mb-3">Features</h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {["Air Conditioning", "Bluetooth", "GPS Navigation", "Backup Camera", "Cruise Control"]
                  .map(item => (
                    <li key={item} className="flex items-center text-gray-500">
                      <img src={assets.check_icon} className="h-4 mr-2" alt="" />
                      {item}
                    </li>
                  ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Right - Space for Billing Info */}
        <form onSubmit={handelSubmit} className='shadow-lg h-max sticky top-18 rounded-xl p-6 space-y-6
        text-gray-500 '>
          <p className='flex items-center justify-between text-2xl text-gray-800 
          font-semibold'>{currency}{car.pricePerDay}<span className='text-base
          text-gray-400 font-normal'> per day</span></p>

          <hr className='border-borderColor my-6'/>

          <div className='flex flex-col gap-2'>
            <label htmlFor="pickup-date"></label>
            <input type="date" className='border border-borderColor px-3 py-2 
            rounded-lg' required id='pickup-date' min={new Date().toISOString().split('T')[0]} />
          </div>

          <div className='flex flex-col gap-2'>
            <label htmlFor="return-date"></label>
            <input type="date" className='border border-borderColor px-3 py-2 
            rounded-lg' required id='return-date' min={new Date().toISOString().split('T')[0]} />
          </div>

          <button className='w-full bg-primary hover:bg-primary-dull
          transition-all py-3 font-medium text-white rounded-xl cursor-pointer'
          >Book Now</button>

          <p className='text-center text-sm'>No credit card required to reserve</p>

        </form>
        
      </div>
    </div>
  );
};

export default CarDetails;