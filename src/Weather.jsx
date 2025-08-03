import React, { useState } from 'react'
import axios from 'axios';
import "./App.css";
import  cloud from "./assets/weathercloud.png";
function Weather() {
    const[city, setCity] = useState();
    const[weather, setWeather] = useState();
    const handleCityChange = (event) => {
      setCity(event.target.value)
    }

    const fetchWeather =async () => {
      try {
        const response = await axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${'80c5386f5404f726608c86a7b0506c30'}`)
        setWeather(response);
      }
    catch(error){
      console.log("Error Featching weather data", error);
    }
    }
    const handleClick = () => {
      fetchWeather();
    }
  return (
    <div className="weather-container">
        <h2>Weather App</h2>
        <input type="text" value={city} placeholder="Enter City Name" onChange={handleCityChange}/>
        <button onClick={handleClick}>Get Weather</button>

        {weather && <>
          <div className='weather-info'>
            <img src={cloud} />
            <h3>{weather.data.name}</h3>
            <p>Temp is : {weather.data.main.temp}</p>
            <p> {weather.data.weather[0].description}</p>
          </div>
        </>
        }
        </div>
  )
}

export default Weather
