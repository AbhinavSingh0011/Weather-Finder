import { useState } from "react";
import SearchBox from './SearchBox';
import InfoBox from "./InfoBox";

export default function WeatherApp() {
    const [weatherInfo, setWeatherInfo] = useState({
        city : "Delhi", 
        feelsLike : 16.44,
        humidity : 56,
        temp :  17.2,
        tempMax : 17.75,
        tempMin : 16.61,
        weather : "broken clouds",
    });

    let updateInfo = (result) => {
            setWeatherInfo(result);
    }

    return(
        <div style={{textAlign: "center"}}>
            <h2>Weather App by Delta</h2>
            <SearchBox updateInfo={updateInfo}/>
            <InfoBox info={weatherInfo}/>
        </div>
    );
}