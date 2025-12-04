// src/api/geolocation.ts
import { getWeatherByCoords } from '@/api/openWeather';
import { WeatherResponse } from '@/assets/types/responses';

const GEOLOCATION_OPTIONS: PositionOptions = {
    enableHighAccuracy: true,
    timeout: 1500,
    maximumAge: 0,
};

export type GeolocationSuccessHandler = (data: WeatherResponse) => void;
export type GeolocationErrorHandler = (error: GeolocationPositionError) => void;

/**
 * Request weather for current browser geolocation with retries.
 *
 * @param apiKey - OpenWeather API key.
 * @param onSuccess - Callback invoked with weather data after successful request.
 * @param onError - Optional callback invoked when all retries fail or permission denied.
 * @param maxAttempts - Maximum number of retry attempts.
 * @param attempt - Current attempt number (internal, do not pass manually).
 */
export function requestGeolocationWeather(
  apiKey: string,
  onSuccess: GeolocationSuccessHandler,
  onError?: GeolocationErrorHandler,
  maxAttempts = 10,
  attempt = 1,
): void {
    if (!('geolocation' in navigator) || !apiKey) return;

    navigator.geolocation.getCurrentPosition(
        async (pos) => {
            try {
                const data = await getWeatherByCoords(
                    pos.coords.latitude,
                    pos.coords.longitude,
                    apiKey,
                );
                onSuccess(data);
            } catch (e) {
                console.warn('Geolocation weather fetch error', e);
                // считаем это финальной ошибкой запроса к API
                onError?.(e as unknown as GeolocationPositionError);
            }
        },
        (error) => {
            const canRetry =
                (error.code === error.POSITION_UNAVAILABLE || error.code === error.TIMEOUT) &&
                attempt < maxAttempts;

            if (canRetry) {
                console.warn(`Geolocation retry ${attempt}/${maxAttempts} (code: ${error.code})`);
                setTimeout(
                    () =>
                        requestGeolocationWeather(
                            apiKey,
                            onSuccess,
                            onError,
                            maxAttempts,
                            attempt + 1,
                        ),
                    500,
                );
                return;
            }

            if (error.code === error.PERMISSION_DENIED) {
                console.warn('Geolocation permission denied', error);
            } else {
                console.warn('Geolocation error (no more retries):', error);
            }

            onError?.(error);
        },
        GEOLOCATION_OPTIONS,
    );
}
