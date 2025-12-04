import {WeatherDescription} from "./responses";

export interface WeatherCityShortModel {
    city: string;
    tempMax: number;
    tempMin: number;
    feelsLike: number;
    humidity: number;
    windSpeed: number;
    country: string;
    weather: WeatherDescription[];
}
