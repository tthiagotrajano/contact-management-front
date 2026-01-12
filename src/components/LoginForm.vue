<template>
  <div class="login-page" :style="{ backgroundImage: `url(${background})` }">
    <form class="login-form" @submit.prevent="handleSubmit">
      <img :src="logo" alt="Blue Tecnology" class="login-logo" />
      <p class="login-welcome">Agenda de Contatos</p>

      <div class="login-inputs">
        <label>Email</label>
        <input
          type="text"
          placeholder="email@gmail.com"
          v-model="email"
          required
        />

        <label>Senha</label>
        <input
          type="password"
          placeholder="********"
          v-model="password"
          required
        />
      </div>

      <button type="submit" class="login-button" :disabled="loading">
        {{ loading ? "Loading..." : "LOGIN" }}
      </button>
    </form>

    <div v-if="showModal" class="modal-overlay">
      <div class="modal">
        <div class="modal-icon">
          <font-awesome-icon :icon="['fas', 'exclamation-circle']" size="2x" />
        </div>
        <p>{{ modalMessage }}</p>
        <button @click="showModal = false">Fechar</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { loginUser } from "../services/api";
import logo from "../assets/logo.png";
import background from "../assets/background.png";

import { library } from "@fortawesome/fontawesome-svg-core";
import { faExclamationCircle } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/vue-fontawesome";
library.add(faExclamationCircle);

const email = ref("");
const password = ref("");
const loading = ref(false);
const showModal = ref(false);
const modalMessage = ref("");

const router = useRouter();

const handleSubmit = async () => {
  loading.value = true;
  showModal.value = false;

  try {
    const response = await loginUser(email.value, password.value);

    if (response.status === 200) {
      router.push({ name: "Contacts" });
    }

  } catch (err) {
    console.log(err);
    
    if (err.response && err.response.status === 404) {
      modalMessage.value = "Usuário ou senha incorreto.";
    } else {
      modalMessage.value = "Ocorreu um erro, contate o suporte.";
    }
    showModal.value = true;
  } finally {
    loading.value = false;
  }
};
</script>

<style>
html, body, #app, [data-v-app] {
  margin: 0 !important;
  padding: 0 !important;
  height: 100%;
  width: 100%;
  box-sizing: border-box;
  overflow: hidden;
  font-family: Avenir, Helvetica, Arial, sans-serif;
}

.login-page {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100%;
  width: 100%;
  background-size: cover;
  background-position: center;
}

.login-form {
  background: rgba(255, 255, 255, 0.95);
  padding: 40px;
  border-radius: 8px;
  text-align: center;
  box-shadow: 0 4px 12px rgba(0,0,0,0.2);
}

.login-logo {
  width: 150px;
  margin-bottom: 20px;
}

.login-inputs {
  display: flex;
  flex-direction: column;
  gap: 15px;
  margin-bottom: 20px;
}

.login-inputs input {
  padding: 10px;
  border-radius: 4px;
  border: 1px solid #ccc;
}

.login-button {
  padding: 10px;
  width: 100%;
  border: none;
  border-radius: 4px;
  background-color: #0078d7;
  color: white;
  cursor: pointer;
  transition: background 0.2s;
}

.login-button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.login-button:hover:not(:disabled) {
  background-color: #005fa3;
}

.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0,0,0,0.5);
  display: flex;
  justify-content: center;
  align-items: center;
}

.modal {
  background: white;
  padding: 30px;
  border-radius: 8px;
  text-align: center;
}

.modal-icon {
  margin-bottom: 15px;
}
</style>
