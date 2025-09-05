<template>
  <q-layout view="lHh Lpr lFf">

    <q-page-container>
      <q-page class="row items-center justify-center bg-grey-2">

        <q-card class="q-pa-lg" style="max-width: 400px; width: 100%">
          <q-card-section class="text-center">
            <div class="text-h5 q-mb-md">Registro de Usuario</div>

            <!-- Mensajes globales -->
            <q-banner v-if="successMessage" class="bg-green-2 text-green-10 q-mb-md">
              {{ successMessage }}
            </q-banner>
            <q-banner v-if="errorMessage" class="bg-red-2 text-red-10 q-mb-md">
              {{ errorMessage }}
            </q-banner>

            <q-form @submit.prevent="register" class="column q-gutter-md">

              <!-- Nombre completo -->
              <q-input
                filled
                v-model.trim="fullName"
                label="Nombre completo"
                placeholder="Ej: Ana López"
                :rules="[ val => !!val || 'El nombre es requerido' ]"
              />

              <!-- Correo -->
              <q-input
                filled
                v-model.trim="email"
                type="email"
                label="Correo"
                placeholder="ejemplo@correo.com"
                :rules="[ val => !!val || 'El correo es requerido' ]"
              />
              <div v-if="emailError" class="text-negative text-caption">{{ emailError }}</div>

              <!-- Contraseña -->
              <q-input
                filled
                v-model="password"
                type="password"
                label="Contraseña"
                placeholder="Mínimo 8 caracteres, mayúscula, minúscula, número y símbolo"
                :rules="[ val => !!val || 'La contraseña es requerida' ]"
              />
              <div v-if="passwordError" class="text-negative text-caption">{{ passwordError }}</div>

              <!-- Confirmar contraseña -->
              <q-input
                filled
                v-model="confirmPassword"
                type="password"
                label="Confirmar contraseña"
                placeholder="Repite tu contraseña"
                :rules="[ val => !!val || 'Debe confirmar la contraseña' ]"
              />
              <div v-if="confirmPasswordError" class="text-negative text-caption">{{ confirmPasswordError }}</div>

              <!-- Selección de rol -->
              <q-select
                filled
                v-model="role"
                :options="roles"
                label="Selecciona tu rol"
                :rules="[ val => !!val || 'Debes seleccionar un rol' ]"
              />

              <!-- Términos -->
              <q-checkbox
                v-model="termsAccepted"
                label="Acepto los términos y condiciones"
              />
              <div v-if="!termsAccepted && triedSubmit" class="text-negative text-caption">
                Debes aceptar los términos para continuar.
              </div>

              <!-- reCAPTCHA -->
              <div id="recaptcha"></div>
              <div v-if="captchaError" class="text-negative text-caption">{{ captchaError }}</div>

              <!-- Botón -->
              <q-btn
                type="submit"
                label="Registrarme"
                color="positive"
                unelevated
                class="full-width"
              />

            </q-form>

            <div class="q-mt-md text-caption">
              ¿Ya tienes cuenta?
              <router-link to="/login">Inicia sesión aquí</router-link>
            </div>
          </q-card-section>
        </q-card>

      </q-page>
    </q-page-container>
  </q-layout>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const fullName = ref('')
const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const role = ref('')
const roles = ref([
  { label: 'Usuario', value: 'user' },
  { label: 'Administrador', value: 'admin' }
])
const termsAccepted = ref(false)
const triedSubmit = ref(false)

const emailError = ref('')
const passwordError = ref('')
const confirmPasswordError = ref('')
const errorMessage = ref('')
const successMessage = ref('')
const captchaError = ref('')

let captchaToken = ref('')
const siteKey = '6Lc3H70rAAAAAH9QrJbrFS_1Up1VpkUcq9uqdQWl'

// Inicializa reCAPTCHA
onMounted(() => {
  if (window.grecaptcha) {
    window.grecaptcha.render('recaptcha', {
      sitekey: siteKey,
      callback: (token) => {
        captchaToken.value = token
        captchaError.value = ''
      },
      'error-callback': () => {
        captchaError.value = 'Error cargando reCAPTCHA. Intenta de nuevo.'
      },
      'expired-callback': () => {
        captchaError.value = 'El reCAPTCHA expiró. Valídalo otra vez.'
        captchaToken.value = ''
      }
    })
  }
})

// Registro
const register = () => {
  triedSubmit.value = true
  emailError.value = ''
  passwordError.value = ''
  confirmPasswordError.value = ''
  errorMessage.value = ''
  successMessage.value = ''
  captchaError.value = ''

  const cleanEmail = email.value.trim()
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(cleanEmail)) {
    emailError.value = 'Formato de correo inválido.'
    return
  }

  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/
  if (!passwordRegex.test(password.value)) {
    passwordError.value = 'La contraseña debe tener mínimo 8 caracteres e incluir mayúscula, minúscula, número y símbolo.'
    return
  }

  if (password.value !== confirmPassword.value) {
    confirmPasswordError.value = 'Las contraseñas no coinciden.'
    return
  }

  if (!role.value) {
    errorMessage.value = 'Debes seleccionar un rol.'
    return
  }

  if (!termsAccepted.value) {
    errorMessage.value = 'Debes aceptar los términos y condiciones.'
    return
  }

  if (!captchaToken.value) {
    captchaError.value = 'Debes validar el reCAPTCHA.'
    return
  }

  const users = JSON.parse(localStorage.getItem('users')) || []
  const exists = users.find(u => u.email === cleanEmail)
  if (exists) {
    errorMessage.value = 'El correo ya está registrado.'
    return
  }

  const newUser = {
    fullName: fullName.value.trim(),
    email: cleanEmail,
    password: password.value,
    role: role.value,
    createdAt: new Date().toISOString()
  }

  users.push(newUser)
  localStorage.setItem('users', JSON.stringify(users))

  successMessage.value = '✅ Registro exitoso. Redirigiendo...'
  setTimeout(() => router.push('/login'), 2000)
}
</script>
