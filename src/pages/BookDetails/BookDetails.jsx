import React from 'react'
import { useLoaderData, useParams } from 'react-router'

function BookDetails() {
    const {bookId} = useParams();
    const BookId = parseInt(bookId)
    const data = useLoaderData();
   const singleBook = data.find(book => book.bookId === BookId)
   const {bookName,author,image,review,totalPages,rating,category,tags,publisher,yearOfPublishing} = singleBook;
    
  return (
    <div>
      <div>
        <img src={image} alt="" className='h-56'/>
      </div>
      <div></div>
    </div>
  )
}

export default BookDetails
