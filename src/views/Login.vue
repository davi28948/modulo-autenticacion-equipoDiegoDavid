<template>
  <q-layout view="lHh Lpr lFf">

    <!-- Contenedor de páginas -->
    <q-page-container>
      <q-page class="row items-center justify-center bg-grey-2">

        <!-- Tarjeta del formulario -->
        <q-card class="q-pa-lg" style="max-width: 400px; width: 100%">
          <q-card-section class="text-center">
            <div class="text-h5 q-mb-md">Iniciar Sesión</div>

            <!-- Mensaje de error -->
            <q-banner v-if="errorMessage" class="bg-red-2 text-red-10 q-mb-md">
              {{ errorMessage }}
            </q-banner>

            <!-- Formulario -->
            <q-form @submit.prevent="login" class="column q-gutter-md">

              <!-- Email -->
              <q-input
                filled
                v-model.trim="email"
                type="email"
                label="Correo"
                placeholder="ejemplo@correo.com"
                :rules="[ val => !!val || 'El correo es obligatorio', 
                          val => emailRegex.test(val) || 'Formato de correo inválido' ]"
              />

              <!-- Contraseña -->
              <q-input
                filled
                v-model="password"
                type="password"
                label="Contraseña"
                placeholder="Mínimo 8 caracteres, mayúscula y número"
                :rules="[ val => !!val || 'La contraseña es obligatoria', 
                          val => passwordRegex.test(val) || 'Contraseña insegura' ]"
              />

              <!-- Botón -->
              <q-btn
                type="submit"
                :label="isBlocked ? `Bloqueado (${remainingTime}s)` : 'Ingresar'"
                :disable="isBlocked"
                color="primary"
                unelevated
                class="full-width"
              />

              <!-- Mensaje de bloqueo -->
              <div v-if="isBlocked" class="text-negative text-caption q-mt-sm">
                Demasiados intentos fallidos. Intenta de nuevo en {{ remainingTime }}s.
              </div>

            </q-form>

            <!-- Link a registro -->
            <div class="q-mt-md text-caption">
              ¿No tienes cuenta?
              <router-link to="/register">Regístrate aquí</router-link>
            </div>
          </q-card-section>
        </q-card>

      </q-page>
    </q-page-container>
  </q-layout>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();

const email = ref("");
const password = ref("");
const errorMessage = ref("");
const attempts = ref(0);
const isBlocked = ref(false);
const remainingTime = ref(0);
let blockTimer = null;

// Regex de validaciones
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/; 

// Función de login
const login = () => {
  errorMessage.value = "";

  if (!email.value || !password.value) {
    errorMessage.value = "Todos los campos son obligatorios.";
    return;
  }

  if (!emailRegex.test(email.value)) {
    errorMessage.value = "Formato de correo inválido.";
    return;
  }

  if (!passwordRegex.test(password.value)) {
    errorMessage.value = "La contraseña debe tener mínimo 8 caracteres, incluir mayúscula, minúscula y número.";
    return;
  }

  // Obtener usuarios desde localStorage
  const users = JSON.parse(localStorage.getItem("users")) || [];
  const user = users.find(u => u.email === email.value.trim());

  if (!user) {
    handleError("El correo no está registrado.");
    return;
  }

  if (user.password !== password.value) {
    handleError("Contraseña incorrecta.");
    return;
  }

  // Guardar token y usuario en localStorage
  const token = Math.random().toString(36).substring(2); 
  localStorage.setItem("sessionToken", token);
  localStorage.setItem("loggedUser", JSON.stringify(user));

  // Redirigir según rol
  if(user.role === 'admin') {
    router.push("/dashboard-admin");
  } else {
    router.push("/dashboard-user");
  }
};

// Manejo de errores con bloqueo
const handleError = (message) => {
  attempts.value++;
  errorMessage.value = message;

  if (attempts.value >= 3) {
    isBlocked.value = true;
    remainingTime.value = 30; 

    blockTimer = setInterval(() => {
      remainingTime.value--;
      if (remainingTime.value <= 0) {
        clearInterval(blockTimer);
        isBlocked.value = false;
        attempts.value = 0;
      }
    }, 1000);
  }
};
</script>
