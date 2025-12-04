export enum WeatherIcon {
    ClearSkyDay = "01d",
    ClearSkyNight = "01n",

    FewCloudsDay = "02d",
    FewCloudsNight = "02n",

    ScatteredCloudsDay = "03d",
    ScatteredCloudsNight = "03n",

    BrokenCloudsDay = "04d",
    BrokenCloudsNight = "04n",

    ShowerRainDay = "09d",
    ShowerRainNight = "09n",

    RainDay = "10d",
    RainNight = "10n",

    ThunderstormDay = "11d",
    ThunderstormNight = "11n",

    SnowDay = "13d",
    SnowNight = "13n",

    MistDay = "50d",
    MistNight = "50n",
}

export const WeatherIconDescription: Record<WeatherIcon, string> = {
    [WeatherIcon.ClearSkyDay]: "clear sky",
    [WeatherIcon.ClearSkyNight]: "clear sky",

    [WeatherIcon.FewCloudsDay]: "few clouds",
    [WeatherIcon.FewCloudsNight]: "few clouds",

    [WeatherIcon.ScatteredCloudsDay]: "scattered clouds",
    [WeatherIcon.ScatteredCloudsNight]: "scattered clouds",

    [WeatherIcon.BrokenCloudsDay]: "broken clouds",
    [WeatherIcon.BrokenCloudsNight]: "broken clouds",

    [WeatherIcon.ShowerRainDay]: "shower rain",
    [WeatherIcon.ShowerRainNight]: "shower rain",

    [WeatherIcon.RainDay]: "rain",
    [WeatherIcon.RainNight]: "rain",

    [WeatherIcon.ThunderstormDay]: "thunderstorm",
    [WeatherIcon.ThunderstormNight]: "thunderstorm",

    [WeatherIcon.SnowDay]: "snow",
    [WeatherIcon.SnowNight]: "snow",

    [WeatherIcon.MistDay]: "mist",
    [WeatherIcon.MistNight]: "mist",
};
