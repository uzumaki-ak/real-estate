import React from "react";
import { HiLocationMarker } from "react-icons/hi";
import "./SearchBar.css";

const SearchBar = ({ filter, setFilter, onSearch }) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSearch) {
      onSearch(filter);
    }
  };

  return (
    <form className="modern-search-bar" onSubmit={handleSubmit}>
      <HiLocationMarker className="search-icon" size={24} />
      <input
        placeholder="Search by title, city, or country..."
        type="text"
        value={filter || ""}
        onChange={(e) => setFilter && setFilter(e.target.value)}
      />
      <button type="submit" className="modern-search-btn">Search</button>
    </form>
  );
};

export default SearchBar;
