import { useState, useEffect } from 'react';
import axios from 'axios';

const Country = ({ country }) => {

    const [weather, setWeather] = useState(null);

    useEffect(() => {
        const apiKey = import.meta.env.VITE_WEATHER_KEY;
        const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?q=${country.capital ? country.capital[0] : 'London'}&appid=${apiKey}&units=metric`;

        axios.get(weatherUrl)
            .then(response => {
                setWeather(response.data);
            })
            .catch(error => {
                console.error('Error fetching weather data:', error);
            });
    }, [country]);

  return (
    <div>
      <h1>{country.name.common}</h1>
      <p>Capital: {country.capital ? country.capital[0] : 'N/A'}</p>
      <p>Area: {country.area}</p>

      <h3>Languages:</h3>
      <ul>
        {/* Object.values converts {en: "English"} to ["English"] */}
        {Object.values(country.languages || {}).map(lang => (
          <li key={lang}>{lang}</li>
        ))}
      </ul>

      {/* Access the PNG flag specifically */}
      <img 
        src={country.flags.png} 
        alt={country.name.common} 
        width="150" 
      />
      {weather && (
        <div>
          <h3>Weather in {country.capital ? country.capital[0] : 'London'}</h3>
          <p>Temperature: {weather.main.temp}°C</p>
          <p>Description: {weather.weather[0].description}</p>
        </div>
      )}
    </div>
  )
}

export default Country