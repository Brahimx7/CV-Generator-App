import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/Home.vue'
import SignInView from '../views/SignInView.vue'
import ContactUs from '../views/contact.vue'
import createcv from '../views/generatecv.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
  {
    path: '/',
    component: HomeView
  },
  {
    path: '/signin',
    component: SignInView
  },
  {
    path : '/Contact',
    component : ContactUs
  },
  {
    path:'/generate' , 
    component : createcv
  }

         ],


})

export default router
