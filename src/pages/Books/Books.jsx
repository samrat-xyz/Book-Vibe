import React from 'react'
import Book from './Book'

function Books({books}) {
  
  return (
    <div className='my-6'>
      <h1 className='text-4xl font-bold text-center'>Books</h1>
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-2'>
        {
          books.map(book=><Book book={book} key={book.bookId}/> )
        }
      </div>
    </div>
  )
}

export default Books
