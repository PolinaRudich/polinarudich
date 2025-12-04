import { createApp } from 'vue';
import WeatherWidget from './components/WeatherWidget.vue';
import './styles/main.scss';

(function mountWidgets() {
    const tags = Array.from(
        document.getElementsByTagName('weather-widget')
    ) as HTMLElement[];

    if (tags.length === 0) return;

    tags.forEach((el) => {
        // collect widget attributes as root props
        const props: Record<string, string> = {};
        for (const { name, value } of Array.from(el.attributes)) {
            props[name] = value;
        }

        // pass props when creating app; mount only with the element
        const app = createApp(WeatherWidget, props);
        app.mount(el);
    });
})();
