<template>
    <div class="DetailsPage" v-if="city">
        <div class="header">
            <h1 v-if="city.location" class="title">{{ city.location }}</h1>
            <p v-if="city.description" class="subtitle">{{ city.description }}</p>
        </div>

        <div class="main">
            <div v-if="city.temp" class="temp text-p3" v-html="city.temp" />

            <DetailsRow
                v-for="row in detailRows"
                :key="row.label"
                :label="row.label"
                :value="row.value"
            />
        </div>
    </div>
    <div v-else class="DetailsPage empty">{{ NO_CITY_SELECTED }}</div>
</template>

<script setup lang="ts">
    import { computed } from 'vue';
    import type { WeatherResponse } from '@/assets/types/responses';
    import { formatDate, formatTime } from '@/assets/utils/helpers';
    import DetailsRow from './DetailsRow.vue';
    import { DETAILS_LABELS, NO_CITY_SELECTED } from '@/assets/constants';

    type WeatherWithLocalTime = WeatherResponse & {
        localTime?: {
            weekday?: string;
            date?: string;
        };
    };

    interface CityDetailsViewModel {
        location: string;
        description: string;
        temp: string;
        tempMax: string;
        tempMin: string;
        feelsLike: string;
        humidity: string;
        pressure: string;
        wind: string;
        clouds: string;
        sunrise: string;
        sunset: string;
        localTime: string;
    }

    const props = withDefaults(
        defineProps<{
            currentCity: WeatherWithLocalTime | null;
        }>(),
        {
            currentCity: null,
        },
    );

    const city = computed<CityDetailsViewModel | null>(() => {
        const src = props.currentCity;
        if (!src) return null;

        const main = src.main;
        const sys = src.sys;

        const temp = main?.temp;
        const tempMax = main?.temp_max;
        const tempMin = main?.temp_min;
        const feels = main?.feels_like;
        const humidity = main?.humidity;
        const pressure = main?.pressure;

        const windSpeed = src.wind?.speed;
        const cloudsAll = src.clouds?.all;

        return {
            location: src.name ? `${src.name}${sys?.country ? `, ${sys.country}` : ''}` : '',
            description: src.weather?.[0]?.description ?? '',

            temp: temp == null ? '' : `${temp} &deg;C`,
            tempMax: tempMax == null ? '' : `${tempMax} &deg;C`,
            tempMin: tempMin == null ? '' : `${tempMin} &deg;C`,
            feelsLike: feels == null ? '' : `${feels} &deg;C`,

            humidity: humidity == null ? '' : `Humidity: ${humidity}%`,
            pressure: pressure == null ? '' : `${pressure}hPa`,
            wind: windSpeed == null ? '' : `${windSpeed} m/s`,
            clouds: cloudsAll == null ? '' : `Cloudiness: ${cloudsAll}%`,

            sunrise: sys?.sunrise == null ? '' : formatTime(sys.sunrise),
            sunset: sys?.sunset == null ? '' : formatTime(sys.sunset),

            localTime: src.localTime
                ? `${src.localTime.weekday ?? ''}${
                      src.localTime.date ? `, ${formatDate(src.localTime.date)}` : ''
                  }`
                      .trim()
                      .replace(/^, /, '')
                : '',
        };
    });

    const detailRows = computed(() => {
        if (!city.value) return [];
        const c = city.value;

        return [
            { label: DETAILS_LABELS.Min, value: c.tempMin },
            { label: DETAILS_LABELS.Max, value: c.tempMax },
            { label: DETAILS_LABELS.FeelsLike, value: c.feelsLike },
            { label: DETAILS_LABELS.Humidity, value: c.humidity },
            { label: DETAILS_LABELS.Pressure, value: c.pressure },
            { label: DETAILS_LABELS.Wind, value: c.wind },
            { label: DETAILS_LABELS.Cloudiness, value: c.clouds },
            { label: DETAILS_LABELS.Sunrise, value: c.sunrise },
            { label: DETAILS_LABELS.Sunset, value: c.sunset },
            { label: DETAILS_LABELS.LocalTime, value: c.localTime },
        ].filter((row) => row.value);
    });
</script>

<style scoped lang="scss">
    .header {
        margin-bottom: var(--spacing-module-module-2);
    }

    .subtitle {
        color: var(--ww-text-muted);
    }
    .main {
        display: flex;
        flex-direction: column;
        gap: 0.4rem;
    }
    .temp {
        text-align: center;
        margin-bottom: 0.5rem;
    }
    .empty {
        text-align: center;
        color: var(--ww-text-muted);
    }
</style>
