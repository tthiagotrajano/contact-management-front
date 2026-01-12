import { createRouter, createWebHistory } from "vue-router";
import LoginForm from "../components/LoginForm.vue";
import AppContactList from "@/components/AppContactList.vue";

const routes = [
  { path: "/", name: "Login", component: LoginForm },
  { path: "/contacts", name: "Contacts", component: AppContactList },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach((to, from, next) => {
  const token = localStorage.getItem("jwtToken");

  if (to.name !== "Login" && !token) {
    next({ name: "Login" });
  } else if (to.name === "Login" && token) {
    next({ name: "Contacts" });
  } 
  else {
    next();
  }
});

export default router;
