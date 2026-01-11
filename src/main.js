import { createApp } from 'vue'
import App from './App.vue'
import { createRouter, createWebHistory } from 'vue-router';
import HomePage from './components/HomePage.vue';
import AboutUsPage from './components/AboutUsPage.vue';
import ToggleComponent from './components/ToggleComponent.vue';
import CountryDetails from './components/CountryDetails.vue';

const router =  createRouter({
  history: createWebHistory(),
  routes: [
    {
        path: '/',
        component: HomePage
    },
    {   
        path: '/about',
        component: AboutUsPage
    },
    {
        path: '/toggleComponent',
        component: ToggleComponent
    },
    {
      path: '/countryDetails',
      component: CountryDetails
    }
  ]
})
createApp(App).use(router).mount('#app')
