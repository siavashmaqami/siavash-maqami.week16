import { useState } from "react";
import { Input } from "./main";
import SuggestionsList from "./SuggestionsList";
import cities from "./cities.json";

function App() {
  const [query, setQuery] = useState("");
  const [hint, setHint] = useState("");

  const handleChange = (e) => {
    const value = e.target.value;
    setQuery(value);

    if (!value) {
      setHint("");
      return;
    }

    const foundCity = cities.find((city) => city.startsWith(value));
    setHint(foundCity || "");
  };

  const filteredCities = query
    ? cities.filter((city) => city.startsWith(query))
    : [];

  const handleSelect = (city) => {
    setQuery(city);
    setHint("");
  };

  const isValidCity = cities.includes(query);

  return (
    <div>
      <Input
        hint={hint}
        handleChange={handleChange}
        query={query}
        isValid={isValidCity}
      />
      <SuggestionsList cities={filteredCities} onSelect={handleSelect} />
    </div>
  );
}

export default App;
