import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/Home.vue'
import SignInView from '../views/SignInView.vue'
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
    path:'/generate' , 
    component : createcv
  }

         ],

           scrollBehavior(to) {
    if (to.hash) {
      return {
        el: to.hash,
        behavior: 'smooth'
      }
    }

    return { top: 0 }
  }


})

export default router
