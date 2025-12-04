import axios from 'axios';
import { WeatherApiCode } from '@/assets/enums/responses';
import { EmptyResponse } from '@/assets/types/responses';
import { generateId } from '@/assets/utils/helpers';

const API_BASE = 'https://api.openweathermap.org/data/2.5';
const API_WEATHER = `${API_BASE}/weather`;

/**
 * Fetch current weather for a city by name from OpenWeather API.
 *
 * @param city - City name to query.
 * @param apiKey - OpenWeather API key.
 * @returns Weather data, "empty" response for 404, or null on other errors.
 */
export async function getWeatherByCityName(city: string, apiKey: string) {
    try {
        const res = await axios.get(API_WEATHER, {
            params: { q: city, appid: apiKey, units: 'metric' },
        });
        return res.data;
    } catch (err: unknown) {
        const emty: EmptyResponse = {
            id: generateId(),
            name: 'No data found',
        };
        return emty;
    }
}

/**
 * Fetch current weather for specific coordinates from OpenWeather API.
 *
 * @param lat - Latitude.
 * @param lon - Longitude.
 * @param apiKey - OpenWeather API key.
 * @returns Weather data or undefined if request fails.
 */
export async function getWeatherByCoords(lat: number, lon: number, apiKey: string) {
    try {
        const res = await axios.get(API_WEATHER, {
            params: { lat, lon, appid: apiKey, units: 'metric' },
        });
        return res.data;
    } catch (err) {
        console.error('Geolocation weather fetch error', err);
    }
}
