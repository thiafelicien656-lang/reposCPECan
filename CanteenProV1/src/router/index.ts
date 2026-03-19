import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import test from '@/components/test.vue'
import AjoutMenu from '@/components/admin/AjoutMenu.vue'
import login from '@/components/authentification/login.vue'
import Acceuil from '@/components/user/Acceuil.vue'
import Profil from '@/components/user/Profil.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
        path :'/cantee/Profil',
        name : 'Profile',
        component : Profil 
    },
    {
     path: '/test',
     name  : 'test',
     component : test
    },
    {
        path : '/cantee/Add/Menu',
        name : 'Ajout menu',
        component : AjoutMenu
    },
    {
        path: '/cantee/Login',
        name : 'Login',
        component:  login
    },
    {
        path : '/cantee/Acceuil',
        name : 'choice',
        component : Acceuil
    }
  ],
})

export default router
