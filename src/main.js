import './assets/main.css';
import 'primevue/resources/themes/lara-dark-indigo/theme.css';
import 'primeflex/primeflex.css';
import 'primeicons/primeicons.css';

import { createApp } from 'vue';
import PrimeVue from 'primevue/config';
import App from './App.vue';

const app = createApp(App);
app.use(PrimeVue);
app.mount('#app');
