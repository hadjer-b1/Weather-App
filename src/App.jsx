import "./App.css";
import { useEffect, useState } from "react";
import VisibilityIcon from "@mui/icons-material/Visibility";
import ThermostatIcon from "@mui/icons-material/Thermostat";
import OpacityIcon from "@mui/icons-material/Opacity";
import SpeedIcon from "@mui/icons-material/Speed";
import CloudIcon from "@mui/icons-material/Cloud";
import AirIcon from "@mui/icons-material/Air";
import ExploreIcon from "@mui/icons-material/Explore";
import morningVid from "./video/morning.mp4"
import afternoonVid from "./video/afternon.mp4"
import eveningVid from "./video/evening.mp4"
import nightVid from "./video/night.mp4"
import afternonAudio from "./audio/forest-nature-322637.mp3"

//Gettiing the API key from the OpenWeatherMap website
const API_Key = "b22819fe34df7c7841a1e7c37a5756de";
//const API_Key =  process.env.REACT_APP_API_KEY; 
function App() {
  // syc means the state is synchronized with the component execution
  // so it updates the state immediately after the component is rendered,
  // in other hand, asyc means the state is not synchronized with the component execution,
  // so it waits for the component to finish rendering before updating the state,
  //  it waits all the time till the excution completed to move on
  // loading, error and weather are state variables called props in React,
  // State variables to manage loading, error, weather data, and city input
  const [loading, setLoading] = useState(true); //Intialize the state to true to show the loading state
  const [error, setError] = useState(null); // Initialize the error state to null to indicate no error initially
  const [weather, setWeather] = useState(null); // Initialize the weather state to null to indicate no weather data initially
  const [city, setCity] = useState("Algiers"); // Setting the default city to Algiers
  const [cityInput, setCityInput] = useState(""); // State for the city input field "the value i entered in the search bar"

  // Fun Function that getted the emoji based on the feels_like temperature
  const getFeelsLikeEmoji = () => {
    if (!weather) return "";
    // Calculate the difference between feels_like and temp
    // temperature that people feel based on various factors like humidity, temp is the actual temperature
    const diff = weather.feels_like - weather.temp;

    if (diff <= -2) return "🥶 Feels colder"; // If feels_like is significantly lower than temp, it indicates colder weather
    if (diff >= 2) return "🥵 Feels hotter";
    return "🌞 Feels just right";
  };
  // This function returns a statement based on the difference between the feels_like and temp values.
  const getFeelsLikeStatement = () => {
    if (!weather) return "";
    const diff = weather.feels_like - weather.temp;
    if (diff <= -2) return "Get a blanket and sleep soundly!💤🛌❄️🧣"; // If feels_like is significantly lower than temp, it indicates colder weather
    if (diff >= 2) return "Your pairs are in the beach! 🌊🏖️🏄‍♀️ ";
    return (
      <>
        Wanna finally accept your friend
        <br /> suggestion to go out!🌴🍉🏖️🍦
      </>
    );
  };
  // Function to treat the search input
  const search = () => {
    // Trim the input to remove whitespace
    const city_Input = cityInput.trim();

    //If the input is empty and the user hits the search button, an alert will be shown
    if (city_Input) {
      // Check if the input is not empty
      setCity(city_Input.trim()); // Trim the input to remove whitespace
      setLoading(true); // Set loading to true to show the loading state
      setCity(city_Input); // Update the city state with the input value
      setCityInput(""); // Clear the input texterea after setting the city
      setError(null); // Clear any previous error
    } else {
      alert("Por favor 🤌, enter a city name"); // If the input is empty, show an alert
    }
  };
  // Fetch weather data when the component mounts or when the city changes
  useEffect(() => {
    // useEffect is used to perform side effects in functional components
    const fetchWeather = async () => {
      console.log("Fetching weather for:", city);
      try {
        // Fetch weather data from OpenWeatherMap API
        if (!API_Key) {
          throw new Error("API key is not defined"); //this in case the API key is not defined
        }
        const response = await fetch(
          //await used to wait for the fetch to complete
          `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_Key}&units=metric`
        );
        // Check if the response is ok, if not throw an error
        if (!response.ok) {
          throw new Error(
            `Ooh! (ఠ ͟ʖఠ) HTTP Error ${response.status} ${response.statusText} `
          );
        }
        // we use JSON to avoid unnecessary data transfer and to make the data more readable
        const data = await response.json(); //await for the response to be converted to JSON
      // await and async are called together, await is used to wait for the async function to complete 
      // we call them the promise, so the async function is a function that returns a promise,
        setWeather({
          // Set the weather state with the fetched data
          name: data.name,
          country: data.sys.country,
          date: new Date(data.dt * 1000).toLocaleDateString(), // Convert Unix timestamp to local date string , multiply by 1000 to convert seconds to milliseconds
          visibility: data.visibility,
          humidity: data.main.humidity,
          pressure: data.main.pressure,
          clouds: data.clouds.all,
          description: data.weather[0].description, // Get the weather , [0] is used to get the first element of the array
          icon: data.weather[0].icon, // Get the weather icon
          wind: data.wind,
          temp: data.main.temp,
          feels_like: data.main.feels_like,
        });
      } catch (error) {
        console.error("Error fetching weather data:", error.message);
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };
    // Call the fetchWeather function to fetch the weather data
    fetchWeather();
  }, [city]); //[city] means that the effect will run whenever the city changes,
  // so if the user searches for a new city,
  // the effect will run again and fetch the new weather data.

  //function that change the mode of the app based time of the day morning, afternoon, evening, night
  const getDaysTime = () => {
    const hours = new Date().getHours();
    if (hours >= 5 && hours < 12) return "morning";
    if (hours >= 12 && hours < 17) return "afternoon";
    if (hours >= 17 && hours < 21) return "evening";
    return "night";
  };
  //Set background video based on the time 
  let  videoBg = getDaysTime() === "morning"? morningVid
            : getDaysTime() === "afternoon"? afternoonVid
            : getDaysTime() === "evening"? eveningVid
            :nightVid;
  // Set the background color based on the time of day
  /*document.body.style.backgroundColor =
    getDaysTime() === "morning"
      ? "#FFFAF0"
      : getDaysTime() === "afternoon"
      ? "#FFFACD"
      : getDaysTime() === "evening"
      ? "#FFDAB8"
      : "#2C3E52";*/
  // document.getElementById("audio-nature").volume = 0.2;
  // the loading && Loading wrote inside the var space not out because it is a conditional rendering,
  // so it will only render the loading text when the loading state is true, and the same for the error and weather states.
  // and they are called props in React, they are used to pass data.
  return (
    <div className="App">
    <div className="MyApp">
      <h1>⛅ Weather App</h1>
      <div className="search-container">
        <h2> Please Insert a City Name:</h2>
        <input
          type="text"
          value={cityInput}
          onChange={(e) => setCityInput(e.target.value)} // Update the cityInput state with the value from the input field
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              search(); // When the user hits Enter the search function is called.
            }
          }}
          placeholder="Enter city name"
          className="searchBar"
          name="searchBar" // it is used to identify the input field in the form
        />
        <button className="search" onClick={() => search()}>
          Get Weather
        </button>
      </div>
      {loading && <p>Loading...</p> } 
      {error && <p>{error}</p>}
      {weather && (
        <div className="weather-info">
          <div>
            <h2>{weather.name}</h2>
            <h3>{weather.country}</h3>
          </div>
          <div className="weather-detail-temp">
            <img
              src={`https://openweathermap.org/img/wn/${weather.icon}@2x.png`}
              alt={weather.description}
              className="weather-icon-temp"
            />
            <ThermostatIcon className="icon-temp" />
            <p> {weather.temp}°C</p>
          </div>
          <p className="weather-description">{weather.description}</p>
          <p>{weather.date}</p>
          <div className="weather-details">
            <div className="weather-detail">
              <VisibilityIcon className="icon-visib icon-mui" />
              <p>Visibility: {weather.visibility} m</p>
            </div>
            <div className="weather-detail">
              <OpacityIcon className="icon-opaci icon-mui" />
              <p>Humidity: {weather.humidity}%</p>
            </div>
            <div className="weather-detail">
              <SpeedIcon className="icon-speed icon-mui" />
              <p>Pressure: {weather.pressure} hPa</p>
            </div>
            <div className="weather-detail">
              <CloudIcon className="icon-cloud icon-mui" />
              <p>Cloudiness: {weather.clouds}%</p>
            </div>
            <div className="weather-detail">
              <AirIcon className="icon-air icon-mui" />
              <p>Wind Speed: {weather.wind.speed}</p>
            </div>
            <div className="weather-detail">
              <ExploreIcon className="icon-nav icon-mui" />
              <p>Wind Direction: {weather.wind?.deg ?? "N/A"}°</p>
            </div>
          </div>
          <p></p>
          <div className="feels-like">
            <p>{getFeelsLikeEmoji()}</p>
            <p>{getFeelsLikeStatement()}</p>
          </div>
        </div>
      )}
      <div className = "Map">
      </div>
   
      <footer>
        <p>
          Made By <a href = "https://www.linkedin.com/in/hadjer-blb/" className ="me">GG</a> 🌚
        </p>
      </footer>
    </div>
    <audio className="audio-nature" src={afternonAudio} autoPlay loop />
     <video autoPlay muted loop id = "Vid">
        <source src = {videoBg} type="video/mp4" />
      </video>
    </div>

  );
}

export default App;
