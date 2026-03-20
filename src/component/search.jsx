import React from "react";
import searchIcon from "../assets/searchs.png";

function Search({ searchTerm, setSearchTerm }) {
  return (
    <div className="flex items-center mt-5 bg-white/18 rounded-full shadow-md px-4 py-2 w-full max-w-xl">
      {/* Search Icon */}
      <img src={searchIcon} alt="search" className="w-5 h-5 mr-2" />

      {/* Input */}
      <input
        type="text"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="Search for a movie..."
        className="flex-1 outline-none bg-transparent text-white placeholder-gray-400"
      />
    </div>
  );
}

export default Search;