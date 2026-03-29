import { useState } from "react";
import "./App.css";
import useFetch from "./hooks/UseFetch";
function App() {
  const url = "https://api.escuelajs.co/api/v1/products";
  const { data, loading, error } = useFetch(url);

  return (
    <div className="bg-gray-400 py-10 px-5 min-h-screen">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-4">
          Photos
        </h1>
        {/* show loading event */}
        {loading && (
          <div className="flex justify-center items-center h-96">
            <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-500 border-t-transparent"></div>
          </div>
        )}

        {/* display error message  */}
        {error && (
          <div className="text-center text-red-600 text-2xl font-medium">
            Error: {error}
          </div>
        )}

        {/* if no error occure than display photos  */}
        {!loading && !error && data && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {data.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl"
              >
            <div className="relative h-56 bg-linear-to-br bg-pink-400">
              {item.images && item.images[0] && (
                <img
                  src={item.images[0]}
                  alt={item.title}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              )}
            </div>

            <div className="p-5">
              <h2 className="font-semibold text-lg line-clamp-2 text-gray-800">
                {item.title}
              </h2>
              <p className="text-gray-500 text-sm mt-2 line-clamp-3">
                {item.description}
              </p>
              <div className="mt-6 flex justify-between items-center">
                <span className="text-3xl font-bold text-green-600">
                  ${item.price}
                </span>
              </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
