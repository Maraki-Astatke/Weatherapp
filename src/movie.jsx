

import React, { useEffect, useState } from "react";
import "./App.css";
import logo from "./assets/icon.png";
import star from "./assets/star.png";
import Search from "./component/search";
import Product from "./product";

const API_BASE_URL = "https://api.themoviedb.org/3";
const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

const API_OPTIONS = {
  method: "GET",
  headers: {
    accept: "application/json",
    Authorization: `Bearer ${API_KEY}`,
  },
};

function Movie() {
  const [searchTerm, setSearchTerm] = useState("");
  const [movies, setMovies] = useState([]);

  const fetchMovies = async (query = "") => {
    try {
      const endpoint = query
        ? `${API_BASE_URL}/search/movie?query=${query}`
        : `${API_BASE_URL}/discover/movie`;

      const response = await fetch(endpoint, API_OPTIONS);
      const data = await response.json();

      setMovies(data.results || []);
    } catch (error) {
      console.error("Error fetching movies:", error);
    }
  };

  useEffect(() => {
    fetchMovies(searchTerm);
  }, [searchTerm]);

  return (
    <div className="min-h-screen flex flex-col items-center bg-black px-4">
      {/* Logo */}
      <div className="mt-24">
        <img src={logo} alt="logo" className="w-32 h-32" />
      </div>

      {/* Text */}
      <div className="flex flex-col items-center mt-6 text-center">
        <h2 className="text-white text-4xl font-bold">
          Find Your{" "}
          <span className="bg-gradient-to-r from-purple-400 to-blue-500 bg-clip-text text-transparent">
            Movie
          </span>{" "}
          Without a Hassle <br /> And Enjoy Your{" "}
          <span className="bg-gradient-to-r from-purple-400 to-blue-500 bg-clip-text text-transparent">
            Time
          </span>
          .
        </h2>

        <img src={star} alt="star" className="w-120 h-120 mt-6" />
      </div>

      {/* Search Component */}
      <div className="w-full max-w-xl mt-8">
        <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      </div>

      {/* Movies List */}
<div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12 w-full max-w-6xl">
  {movies.map((movie) => (
    <div key={movie.id} className="bg-gray-900 rounded-lg overflow-hidden text-white">

      {/* Poster */}
      <img
        src={
          movie.poster_path
            ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
            : "https://via.placeholder.com/500"
        }
        alt={movie.title}
        className="w-full h-[300px] object-cover"
      />

      {/* Movie info */}
      <div className="p-3">
        <h3 className="font-bold text-lg">{movie.title}</h3>

        <div className="flex justify-between items-center text-sm text-gray-400 mt-2">
          <p>{movie.release_date?.split("-")[0]}</p>

          <div className="flex items-center gap-1">
            <img src={star} alt="rating" className="w-4 h-4" />
            <span>{movie.vote_average?.toFixed(1)}</span>
          </div>
        </div>

      </div>
    </div>
  ))}
</div>
    </div>
  );
}

export default Movie;





// function App(){
//   return(
//     <div>
//      <Product/>
//     </div>
//   )
// }

// export default App;

