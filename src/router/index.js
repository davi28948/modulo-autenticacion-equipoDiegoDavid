import { createRouter, createWebHistory } from "vue-router";
import Login from "../views/Login.vue";
import Register from "../views/Register.vue";
import Dashboard from "../views/Dashboard.vue"; // 👈 debes crear este archivo

const routes = [
  { path: "/", name: "home", component: Login }, // o tu página principal
  { path: "/login", name: "login", component: Login },
  { path: "/register", name: "register", component: Register },
  { 
    path: "/dashboard", 
    name: "dashboard", 
    component: Dashboard,
    meta: { requiresAuth: true } // opcional: protección
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

// 🔒 Protección de rutas (opcional)
router.beforeEach((to, from, next) => {
  const isAuth = localStorage.getItem("sessionToken"); // si existe token
  if (to.meta.requiresAuth && !isAuth) {
    next("/login"); // si no hay sesión → al login
  } else {
    next();
  }
});

export default router;
