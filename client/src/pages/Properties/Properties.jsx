import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import SearchBar from "../../components/SearchBar/SearchBar";
import "./Properties.css";
import useProperties from "../../hooks/useProperties";
import { PuffLoader } from "react-spinners";
import PropertyCard from "../../components/PropertyCard/PropertyCard";
import { Pagination } from "@mantine/core";

const Properties = () => {
  const { data, isError, isLoading } = useProperties();
  const [searchParams] = useSearchParams();
  const [filter, setFilter] = useState(searchParams.get("search") || "");
  const [activePage, setPage] = useState(1);
  const itemsPerPage = 8;

  // Reset page to 1 when filter changes
  useEffect(() => {
    setPage(1);
  }, [filter]);

  if (isError) {
    return (
      <div className="wrapper">
        <span>Error while fetching data</span>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="wrapper flexCenter" style={{ height: "60vh" }}>
        <PuffLoader
          height="80"
          width="80"
          radius={1}
          color="#4066ff"
          aria-label="puff-loading"
        />
      </div>
    );
  }

  const filteredData = data?.filter(
    (property) =>
      property.title?.toLowerCase().includes(filter.toLowerCase()) ||
      property.city?.toLowerCase().includes(filter.toLowerCase()) ||
      property.country?.toLowerCase().includes(filter.toLowerCase())
  ) || [];

  // Pagination Logic
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const startIndex = (activePage - 1) * itemsPerPage;
  const currentData = filteredData.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className="wrapper">
      <div className="flexColCenter paddings innerWidth properties-container">
        <SearchBar filter={filter} setFilter={setFilter} />

        <div className="properties" style={{ paddingBottom: "1rem", gap: "1.5rem" }}>
          {currentData.length > 0 ? (
            currentData.map((card, i) => (
              <PropertyCard card={card} key={i} />
            ))
          ) : (
            <div className="flexColCenter" style={{ marginTop: "3rem", gap: "1rem" }}>
              <span style={{ fontFamily: "'Instrument Serif', serif", fontSize: "2rem", color: "#111827" }}>
                No Properties Found
              </span>
              <span style={{ fontFamily: "'Inter', sans-serif", color: "#6b7280" }}>
                We couldn't find any properties matching "{filter}". Try searching for a different city or title.
              </span>
            </div>
          )}
        </div>
        
        {/* Pagination UI */}
        {totalPages > 1 && (
          <div style={{ paddingBottom: "4rem", marginTop: "1rem" }}>
            <Pagination 
              value={activePage} 
              onChange={setPage} 
              total={totalPages} 
              color="dark" 
              radius="xl"
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default Properties;
