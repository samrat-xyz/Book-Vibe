import React from 'react'
import bannerImg from "../../assets/Banner.jpg"

function Banner() {
  return (
    <div className="flex justify-center p-4 sm:p-6">
      <div className="flex flex-row items-center gap-6 sm:gap-12 md:gap-24 justify-center py-6 sm:py-8 md:py-12 w-full rounded-xl shadow-lg bg-[#FFFFFF]">
        
        {/* Text Section */}
        <div className="space-y-4 sm:space-y-6 md:space-y-8">
          <h1 className="text-lg sm:text-3xl md:text-6xl font-semibold leading-tight">
            Books to freshen up <br /> your bookshelf
          </h1>
          <button className="px-4 sm:px-6 md:px-8 py-2 sm:py-3 bg-[#23BE0A] rounded-lg text-white font-semibold md:font-bold cursor-pointer text-sm sm:text-base md:text-lg">
            View The List
          </button>
        </div>

        {/* Image Section */}
        <div>
          <img
            src={bannerImg}
            alt="Banner"
            className="w-32 sm:w-64 md:w-96 object-contain"
          />
        </div>
      </div>
    </div>
  )
}

export default Banner
