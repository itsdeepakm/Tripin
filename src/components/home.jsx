import React, { useState, useEffect } from "react";
import "./home.css";

export default function Home() {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [selectedCity, setSelectedCity] = useState(null);
  const [weather, setWeather] = useState(null);
  const [unit, setUnit] = useState("metric");
  const [places, setPlaces] = useState([]);
  const [favorites, setFavorites] = useState(
    JSON.parse(localStorage.getItem("favorites")) || []
  );

  const handleSearch = async (e) => {
    const value = e.target.value;
    setQuery(value);

    if (value.length > 2) {
      const res = await fetch(
        `https://wft-geo-db.p.rapidapi.com/v1/geo/cities?namePrefix=${value}`,
        {
          headers: {
            "X-RapidAPI-Key": "25b653afa9mshdcf3ace50b6f3cbp1972cejsn51dfc29cad76",
            "X-RapidAPI-Host": "wft-geo-db.p.rapidapi.com",
          },
        }
      );
      const data = await res.json();
      setSuggestions(data.data);
    } else {
      setSuggestions([]);
    }
  };

  
  useEffect(() => {
    if (!selectedCity) return;
    const fetchWeather = async () => {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${selectedCity.city}&units=${unit}&appid=6edc96d7e11345570721884f53dbd9c1`
      );
      const data = await res.json();
      setWeather(data);
    };
    fetchWeather();
  }, [selectedCity, unit]);

  
  useEffect(() => {
    if (!selectedCity) return;
    const fetchPlaces = async () => {
      const res = await fetch(
        `https://api.foursquare.com/v3/places/search?near=${selectedCity.city}`,
        {
          headers: {
            Authorization: "W410PFOAFC5G4SNTZM0WCNSOKXSMXKBUYRFYYS1LKYTM55N0",
          },
        }
      );
      const data = await res.json();
      setPlaces(data.results.slice(0, 5));
    };
    fetchPlaces();
  }, [selectedCity]);

  
  const handleAddFavorite = () => {
    if (
      selectedCity &&
      !favorites.some((f) => f.city === selectedCity.city)
    ) {
      const updated = [...favorites, selectedCity];
      setFavorites(updated);
      localStorage.setItem("favorites", JSON.stringify(updated));
    }
  };

  
  const mapUrl =
    selectedCity &&
    `https://www.openstreetmap.org/export/embed.html?bbox=${
      selectedCity.longitude - 0.05
    },${selectedCity.latitude - 0.05},${selectedCity.longitude + 0.05},${
      selectedCity.latitude + 0.05
    }&layer=mapnik`;

  return (
    <div className="home">
      <h1> Travel & Places Explorer</h1>

      
      <input
        type="text"
        placeholder="Search a city..."
        value={query}
        onChange={handleSearch}
        className="search-input"
      />

      
      <ul className="suggestions">
        {suggestions&&suggestions.map((city) => (
          <li
            key={city.id}
            onClick={() => {
              setSelectedCity(city);
              setQuery(city.city);
              setSuggestions([]);
            }}
          >
            {city.city}, {city.country}
          </li>
        ))}
      </ul>


      {favorites&&favorites.length > 0 && (
        <div className="favorites">
          <h3>Favorites:</h3>
          {favorites.map((city, i) => (
            <button
              key={i}
              onClick={() => setSelectedCity(city)}
              className="fav-btn"
            >
              {city.city}
            </button>
          ))}
        </div>
      )}

    
      {weather && selectedCity && (
        <div className="weather-card">
          <h2>Weather in {selectedCity.city}</h2>
          <p>{weather.weather[0].description}</p>
          <h3>
            {Math.round(weather.main.temp)}°{unit === "metric" ? "C" : "F"}
          </h3>
          <button
            onClick={() =>
              setUnit(unit === "metric" ? "imperial" : "metric")
            }
          >
            Switch to °{unit === "metric" ? "F" : "C"}
          </button>
        </div>
      )}

    
      {selectedCity && (
        <button className="add-fav" onClick={handleAddFavorite}>
          Add to Favorites
        </button>
      )}

      
      {places.length > 0 && (
        <div className="attractions">
          <h2>Top Attractions in {selectedCity.city}</h2>
          {places&&places.map((p) => (
            <div key={p.fsq_id} className="place-card">
              <h4>{p.name}</h4>
              <p>{p.location?.address}</p>
            </div>
          ))}
        </div>
      )}

      
      {mapUrl && (
        <div className="map">
          <iframe
            title="map"
            src={mapUrl}
            width="100%"
            height="300"
            style={{ border: 0 }}
          ></iframe>
        </div>
      )}
    </div>
  );
}
