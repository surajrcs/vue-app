import { createApp } from 'vue'
import App from './App.vue'
import { createRouter, createWebHistory } from 'vue-router';
import HomePage from './components/HomePage.vue';
import AboutUsPage from './components/AboutUsPage.vue';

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
    }
  ]
})
createApp(App).use(router).mount('#app')
