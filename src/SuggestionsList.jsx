import React from "react";

function SuggestionsList({ cities, onSelect }) {
  return (
    <ul className="suggestions-list">
      {cities.map((city) => (
        <li key={city} onClick={() => onSelect(city)}>{city}</li>
      ))}
    </ul>
  );
}

export default SuggestionsList;
