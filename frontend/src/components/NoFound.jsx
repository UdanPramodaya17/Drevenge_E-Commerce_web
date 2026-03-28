import React from 'react'

const NoFound = () => {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center">
      <div className="w-24 h-24 rounded-full bg-red-100 flex items-center justify-center">
        <svg
          className="w-12 h-12 text-red-500"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 9v3m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L4.34 17c-.77 1.333.192 3 1.732 3z"
          />
        </svg>
      </div>

      <h1 className="text-2xl font-bold text-red-600 mt-4">
        Product Not Found
      </h1>

      <p className="text-gray-500 mt-2 max-w-md">
        Sorry, we couldn't find the product you're looking for.  
        It might have been removed or does not exist.
      </p>
    </div>
  )
}

export default NoFound
