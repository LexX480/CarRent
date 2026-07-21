import React from 'react'
import Title from './Title'
import { assets, dummyCarData } from '../assets/assets'
import CarCard from './CarCard'
import { useNavigate } from 'react-router-dom'

const FeaturedSection = () => {

  const navigate = useNavigate();
  return (

    <div className='flex flex-col items-center py-24 px-6 md:px-16 lg:px-32'>

      <div>

        <Title title='Featured Vehicles' subTitle='Explore our selection of Premium vehicles available for your next adventure' />
      </div>

      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-18'>
        {
          dummyCarData.slice(0, 6).map((car) => (
            <div key={car._id} className="relative">
              <CarCard car={car} />
              <div className="absolute top-4 left-4 bg-blue-500 text-white text-xs font-semibold px-3 py-1 rounded-full z-10">
                Available Now
              </div>
            </div>
          ))
        }
      </div>

      <button
        onClick={() => {
          navigate('/cars'); scrollTo(0, 0)
        }}
        className='flex items-center justify-center gap-2 px-6 py-2 border border-borderColor hover:bg-gray-50 rounded-md mt-18 cursor-pointer'>
        Explore All Cars
        <img src={assets.arrow_icon} alt="" />
      </button>

    </div>
  )
}

export default FeaturedSection
