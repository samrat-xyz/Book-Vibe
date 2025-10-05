import React from 'react'
import { Link } from 'react-router'

function Book({book}) {
    const {image,bookName,author,publisher,rating,bookId} = book
  return (
    <Link to={`/book-details/${bookId}`}>
    <div className='shadow-xl px-6 py-4 rounded-xl'>
      <div className=' flex justify-center items-center p-6 rounded-2xl bg-[#F9F6EE]'>
        <img
        className='h-56'
        src={image} alt="" />
      </div>
      <div className='my-4'>
        <p className='text-xl font-bold'>{bookName}</p>
        <p className='text-lg text-gray-700'>By: {author}</p>
        
      </div>
      <div className='flex items-center justify-between py-4 border-t border-dashed mt-6'>
        <p>{publisher}</p>
        <p>{rating}</p>
      </div>
    </div>
    </Link>
  )
}

export default Book
