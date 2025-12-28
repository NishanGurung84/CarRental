import React, { useState } from 'react'
import { assets, cityList } from '../assets/assets'

const Hero = () => {
  const [pickupLocation, setPickupLocation] = useState('')

  return (
    <div className='h-screen flex flex-col items-center justify-center gap-14 bg-light text-center mt-10'>

      <h1 className='text-4xl md:text-5xl font-semibold'>Luxury cars on rent</h1>

      <form className='flex flex-col md:flex-row items-start md:items-center justify-between 
      p-6 rounded-lg md:rounded-full w-full max-w-3xl bg-white shadow-[0px_8px_20px_rgba(0,0,0,0.1)]'>

        <div className='flex flex-col md:flex-row items-start md:items-center gap-10 md:ml-8 '>

          <div className='flex flex-col items-start gap-2'>
            <label htmlFor="pickup-location">Pick-up Location</label>
            <select
              id="pickup-location"
              required
              value={pickupLocation}
              onChange={(e) => setPickupLocation(e.target.value)}
              className="w-full text-gray-700 text-sm outline-none appearance-none"
            >
              <option value="">Select Location ↓</option>
              {cityList.map((city) => (
                <option key={city} value={city}>{city}</option>
              ))}
            </select>
          </div>

          {/* Pickup Date */}
          <div className='flex flex-col items-start gap-2'>
            <label htmlFor='pickup-date'>Pick-up Date</label>
            <input
              type="date"
              id="pickup-date"
              min={new Date().toISOString().split('T')[0]}
              className="w-full text-gray-700 text-sm outline-none appearance-none" />
          </div>

          {/* Return Date */}
          <div className='flex flex-col items-start gap-2'>
            <label htmlFor='return-date'>Return Date</label>
            <input
              type="date"
              id="return-date"
              className="w-full text-gray-700 text-sm outline-none appearance-none" />
          </div>
          
        </div>
        <button
          className='flex items-center justify-center gap-2 px-9 py-3 bg-primary 
            hover:bg-primary-dull text-white rounded-full cursor-pointer'
        >
          <img src={assets.search_icon} alt="search" className='brightness-200 w-5 h-5' />
          Search
        </button>
      </form>

      <img src={assets.main_car} alt="car" className='max-h-80' />

    </div>
  )
}

export default Hero
