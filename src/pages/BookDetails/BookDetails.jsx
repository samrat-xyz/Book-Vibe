import React from "react";
import { useLoaderData, useParams } from "react-router";

function BookDetails() {
  const { bookId } = useParams();
  const data = useLoaderData();

  const singleBook = data.find((book) => book.bookId === parseInt(bookId));

  if (!singleBook) {
    return (
      <div className="flex justify-center items-center h-64">
        <p className="text-gray-500 text-lg">Book not found.</p>
      </div>
    );
  }

  const {
    bookName,
    author,
    image,
    review,
    totalPages,
    rating,
    category,
    tags,
    publisher,
    yearOfPublishing,
  } = singleBook;

  return (
    <div className="container mx-auto px-6 py-10">
      <div className="flex flex-col lg:flex-row items-center lg:items-start gap-10 bg-white p-8 rounded-xl shadow-md">
        {/* Left Image Section */}
        <div className="lg:w-1/3 flex justify-center">
          <img
            src={image}
            alt={bookName}
            className=" rounded-lg shadow-sm object-cover"
          />
        </div>

        {/* Right Info Section */}
        <div className="lg:w-2/3 space-y-3">
          {/* Title and Author */}
          <h2 className="text-2xl font-semibold text-gray-800">{bookName}</h2>
          <p className="text-gray-600">
            <span className="font-medium">By :</span> {author}
          </p>

          {/* Category */}
          <p className="text-gray-700 font-medium">{category}</p>

          {/* Review */}
          <div>
            <p className="text-gray-700">
              <span className="font-semibold text-gray-800">Review :</span>{" "}
              {review}
            </p>
          </div>

          {/* Tags */}
          <div className="flex gap-2 items-center flex-wrap">
            <span className="font-semibold text-gray-800">Tag :</span>
            {tags?.map((tag, index) => (
              <span
                key={index}
                className="bg-green-100 text-green-700 text-sm font-medium px-3 py-1 rounded-full"
              >
                #{tag}
              </span>
            ))}
          </div>

          {/* Book Info */}
          <div className="mt-4 space-y-1 text-gray-700">
            <p>
              <span className="font-semibold">Number of Pages:</span> {totalPages}
            </p>
            <p>
              <span className="font-semibold">Publisher:</span> {publisher}
            </p>
            <p>
              <span className="font-semibold">Year of Publishing:</span>{" "}
              {yearOfPublishing}
            </p>
            <p>
              <span className="font-semibold">Rating:</span> ⭐ {rating}
            </p>
          </div>

          {/* Buttons */}
          <div className="flex gap-4 mt-6">
            <button className="px-6 py-2 rounded-md border border-gray-300 hover:bg-gray-100">
              Read
            </button>
            <button className="px-6 py-2 rounded-md bg-cyan-500 hover:bg-cyan-600 text-white">
              Wishlist
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BookDetails;
