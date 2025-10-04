import React from 'react'
import bannerImg from "../../assets/Banner.jpg"
function Banner() {
  return (
   <div className=' flex justify-center p-6'>
     <div className='flex flex-col-reverse md:flex-row items-center gap-24 justify-center py-12 w-full rounded-xl shadow-lg bg-[#FFFFFF]'>
      <div className=' space-y-8'>
        <h1 className='text-2xl md:text-6xl'>Books to freshen up <br /> your bookshelf</h1>
        <button className='px-8 py-3 bg-[#23BE0A] rounded-lg text-white font-bold cursor-pointer'>View The List</button>
      </div>
      <div className=''>
        <img src={bannerImg} alt="" />
      </div>
    </div>
   </div>
  )
}

export default Banner
