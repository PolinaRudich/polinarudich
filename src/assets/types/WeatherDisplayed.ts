import {WeatherDescription} from "./responses";
import {WeatherIcon} from "../enums/weather";

export interface WeatherDisplayed {
    image: string;
    description: number;
    tempMin: number;
    feelsLike: number;
    humidity: number;
    windSpeed: number;
    country: string;
    weather: WeatherDescription;
}
type WeatherIconCode = `${number}${number}${"d" | "n"}`;

export const WeatherIconURL = (icon: WeatherIcon | string) =>
    `https://openweathermap.org/img/wn/${icon}@2x.png`;
