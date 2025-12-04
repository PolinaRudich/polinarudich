<template>
    <div class="MainPage">
        <Transition name="city-fade" mode="out-in">
            <div class="city" :key="city.location || 'empty'">
                <div v-if="city.localTime" class="location caption">{{ city.localTime }}</div>
                <div class="temp text-l1" v-html="city.temp" />
                <div v-if="city.location" class="_flex-container _space-between">
                    <div class="minmax text-p3">
                        <VIcon :name="IconName.ArrowDown" />
                        <div v-html="city.tempMin" />
                    </div>
                    <div class="minmax text-p3">
                        <VIcon :name="IconName.ArrowDown" />
                        <div v-html="city.tempMin" />
                    </div>
                </div>
                <div class="img">
                    <VImage :src="city.icon" alt="Weather icon" :loaderSize="90" />
                </div>
                <div v-if="city.description" class="description text-p3">
                    {{ city.description }}
                </div>
                <div v-if="city.location" class="_flex-container _space-between">
                    <div class="minmax text-p3">
                        <VIcon :name="IconName.Sunrise" />
                        <div v-html="city.sunrise" />
                    </div>
                    <div class="minmax text-p3">
                        <VIcon :name="IconName.Sunset" />
                        <div v-html="city.sunset" />
                    </div>
                </div>
                <div class="details">
                    <div
                        v-if="city.feelsLike"
                        class="details__item text-p4"
                        v-html="city.feelsLike"
                    />
                    <div
                        v-if="city.humidity"
                        class="details__item text-p4"
                        v-html="city.humidity"
                    />
                    <div v-if="city.wind" class="details__item text-p4" v-html="city.wind" />
                    <div v-if="city.clouds" class="details__item text-p4" v-html="city.clouds" />
                    <div
                        v-if="city.dewPoint"
                        class="details__item text-p4"
                        v-html="city.dewPoint"
                    />
                    <div
                        v-if="city.visibility"
                        class="details__item text-p4"
                        v-html="city.visibility"
                    />
                    <div
                        v-if="city.pressure"
                        class="details__item text-p4"
                        v-html="city.pressure"
                    />
                </div>
            </div>
        </Transition>
    </div>
</template>

<script setup lang="ts">
    import { computed } from 'vue';
    import VIcon from '@/components/ui/VIcon.vue';
    import VImage from '@/components/ui/VImage.vue';

    import { formatDate, formatTime } from '@/assets/utils/helpers';
    import { WeatherIconURL } from '@/assets/types/WeatherDisplayed';
    import { IconName } from '@/assets/enums/icon';
    import type { WeatherResponse } from '@/assets/types/responses';
    import { FEELS_LIKE } from '@/assets/constants';

    // WeatherResponse, дополненный возможным полем localTime,
    // которое мы используем только при наличии
    type WeatherWithLocalTime = WeatherResponse & {
        localTime?: {
            weekday?: string;
            date?: string;
        };
    };

    interface CityWeatherViewModel {
        location: string;
        icon: string;
        description: string;

        temp: string;
        tempMax: string;
        tempMin: string;
        feelsLike: string;

        humidity: string;
        pressure: string;
        visibility: string;
        dewPoint: string;

        wind: string;
        clouds: string;

        sunrise: string;
        sunset: string;

        localTime: string;
    }

    /**
     * Props for main page view.
     *
     * @property currentCity - Currently selected city with local time metadata.
     */
    const props = withDefaults(defineProps<{ currentCity?: WeatherWithLocalTime | null }>(), {
        currentCity: null,
    });

    const EMPTY_CITY: CityWeatherViewModel = {
        location: '',
        icon: '',
        description: '',
        temp: '',
        tempMax: '',
        tempMin: '',
        feelsLike: '',
        humidity: '',
        pressure: '',
        visibility: '',
        dewPoint: '',
        wind: '',
        clouds: '',
        sunrise: '',
        sunset: '',
        localTime: '',
    };

    /**
     * Compute main view model for current city (single element).
     */
    const city = computed<CityWeatherViewModel>(() => {
        const src = props.currentCity;
        if (!src) return EMPTY_CITY;

        const main = src.main;
        const sys = src.sys;
        const weather0 = src.weather?.[0];

        const visibilityKm =
            typeof src.visibility === 'number' ? `${(src.visibility / 1000).toFixed(1)}km` : '';

        const temp = main?.temp;
        const tempMax = main?.temp_max;
        const tempMin = main?.temp_min;
        const feels = main?.feels_like;
        const humidity = main?.humidity;
        const pressure = main?.pressure;
        const dewPoint = main?.temp_min;

        const windSpeed = src.wind?.speed;
        const cloudsAll = src.clouds?.all;

        return {
            location: src.name ? `${src.name}${sys?.country ? `, ${sys.country}` : ''}` : '',
            icon: weather0?.icon ? WeatherIconURL(weather0.icon) : '',
            description: weather0?.description ?? '',

            temp: temp == null ? '' : `${temp} &deg;C`,
            tempMax: tempMax == null ? '' : `${tempMax} &deg;C`,
            tempMin: tempMin == null ? '' : `${tempMin} &deg;C`,
            feelsLike: feels == null ? '' : `${FEELS_LIKE} ${feels} &deg;C`,

            humidity: humidity == null ? '' : `Humidity: ${humidity}%`,
            pressure: pressure == null ? '' : `${pressure}hPa`,
            visibility: visibilityKm ? `Visibility: ${visibilityKm}` : '',
            dewPoint: dewPoint == null ? '' : `Dew point: ${dewPoint} &deg;C`,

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
</script>

<style scoped lang="scss">
    .MainPage {
        min-height: 320px;
        display: flex;
        align-items: stretch;
    }

    .city {
        flex: 1;
        border-radius: 1.5rem;
        background: var(--ww-surface);
        display: flex;
        flex-direction: column;
        gap: var(--spacing-module-module-3);
        transition:
            opacity 0.25s ease,
            transform 0.25s ease;
    }

    .location {
        /* только отступы/цвет, без типографики */
        color: var(--ww-text-muted);
        text-align: center;
    }

    .temp {
        margin-top: var(--spacing-module-module-2);
        margin-bottom: var(--spacing-module-module-4);
        text-align: center;
    }

    .img {
        display: flex;
        justify-content: center;
        min-height: 100px;
        margin-bottom: var(--spacing-module-module-4);
    }

    .minmax {
        display: flex;
        align-items: center;
        gap: 0.4rem;
    }

    :global(.v-icon) {
        width: 2rem;
        height: 2rem;
    }

    .details {
        margin-top: var(--spacing-module-module-4);
        display: grid;
        grid-auto-rows: min-content;
        row-gap: var(--spacing-module-module-1);
    }

    .details__item {
        line-height: 1.4;
    }
</style>
