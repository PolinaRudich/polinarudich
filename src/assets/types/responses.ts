import {WeatherApiCode} from "../enums/responses";

export interface WeatherApiResponse {
    cod: WeatherApiCode | string; // code of server response
    message: string; // message of serer response
}

export interface Coord {
    lon: number;
    lat: number;
}

export interface WeatherDescription {
    id: number;
    main: string;
    description: string;
    icon: string;
}

export interface MainWeatherInfo {
    temp: number;
    feels_like: number;
    temp_min: number;
    temp_max: number;
    pressure: number;
    humidity: number;
    sea_level?: number;
    grnd_level?: number;
}

export interface Wind {
    speed: number;
    deg: number;
    gust?: number;
}

export interface Clouds {
    all: number;
}

export interface SysInfo {
    type?: number;
    id?: number;
    country: string;
    sunrise: number;
    sunset: number;
}

export interface WeatherResponse {
    coord: Coord;
    weather: WeatherDescription[];
    base: string;
    main: MainWeatherInfo;
    visibility: number;
    wind: Wind;
    clouds: Clouds;
    dt: number;
    sys: SysInfo;
    timezone: number;
    id: number;
    name: string;
    cod: number;
}
export interface EmptyResponse {
    id: string | number;
    name: string;
}


