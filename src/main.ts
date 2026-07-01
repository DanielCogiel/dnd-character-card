import { createApp } from "vue";
import PrimeVue from "primevue/config";
import Material from "@primeuix/themes/material";
import App from "./App.vue";
import "@/styles/tailwind.css";
import "@/styles/global.scss";

const app = createApp(App);

app.use(PrimeVue, {
    theme: {        
        preset: Material,
        options: {
            cssLayer: {
                name: "primevue",
                order: "theme, base, primevue",
            },
        },
    },
});
app.mount("#app");
