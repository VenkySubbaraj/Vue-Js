import HelloWorld from "./components/HelloWorld.vue";
import LoginForm from "./components/LoginForm.vue";
import SignUp from "./components/SignUp.vue";


import  { createRouter, createWebHistory } from "vue-router";


const routes = [
    {
        name: "Home",
        path: '/',
        component: HelloWorld
    },
    {
        name: "Login",
        path: '/login',
        component: LoginForm
    },
    {
        name: "SignUp",
        path: '/signup',
        component: SignUp
    }
]

const router =  createRouter({
    history: createWebHistory(),
    routes
})

export default router