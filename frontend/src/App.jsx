import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [allCountries, setAllCountries] = useState([]);
  const [filteredCountries, setFilteredCountries] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("http://localhost:8080/api/countries")
      .then((res) => res.json())
      .then((data) => {
        const countriesArray = Object.keys(data.data).map((code) => ({
          code,
          name: data.data[code].country,
          region: data.data[code].region,
        }));

        setAllCountries(countriesArray);
        setFilteredCountries(countriesArray);
      });
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();

    if (search.trim() === "") {
      setFilteredCountries(allCountries);
      return;
    }

    const result = allCountries.filter((c) =>
      c.name.toLowerCase().includes(search.toLowerCase())
    );

    setFilteredCountries(result);
  };

  return (
    <div className="container">
      <h1>Countries List</h1>

      {/* FORM */}
      <form className="search-form" onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Enter country name"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      {/* TABLE */}
      <table className="countries-table">
        <thead>
          <tr>
            <th>Code</th>
            <th>Country</th>
            <th>Region</th>
          </tr>
        </thead>
        <tbody>
          {filteredCountries.map((country) => (
            <tr key={country.code}>
              <td>{country.code}</td>
              <td>{country.name}</td>
              <td>{country.region}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
