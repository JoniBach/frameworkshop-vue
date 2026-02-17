import './assets/main.css'

import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'

const routes = [
	{ path: '/', component: () => import('./pages/Home.vue') },
	{ path: '/input-example', component: () => import('./pages/InputExample.vue') },
]

const router = createRouter({
	history: createWebHistory(),
	routes,
})

createApp(App).use(router).mount('#app')
