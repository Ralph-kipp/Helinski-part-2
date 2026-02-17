import { useState, useEffect } from 'react'
import apiService from './Services/APIcalls'
import Country from './Components/country'
  

function App() {
  const [countries, setCountries] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    apiService.getAll()
      .then(initialCountries => {
        setCountries(initialCountries);
      })
      .catch(error => console.log(error));
  }, []); // Empty dependency array = run once

  const countriesToShow = search === ""
    ? []
    : countries.filter(c => 
        c.name.common.toLowerCase().includes(search.toLowerCase())
      );

  const handleShow = (name) => {
    setSearch(name);
  }

  return (
    <div>
      <h1>Countrybook</h1>
      <input 
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search for a country..."
      />
      
      {countriesToShow.length > 10 && (
        <p>Too many matches, specify another filter</p>
      )}

      {countriesToShow.length <= 10 && countriesToShow.length > 1 && (
        <ul>
          {countriesToShow.map(c => (
            <li key={c.name.common}>
              {c.name.common} 
              <button onClick={() => handleShow(c.name.common)}>show</button>
            </li>
          ))}
        </ul>
      )}

      {countriesToShow.length === 1 && (
        <Country country={countriesToShow[0]} />
      )}
      
      {countriesToShow.length === 0 && search !== "" && (
        <p>No matches found</p>
      )}
    </div>
  )
}

export default App