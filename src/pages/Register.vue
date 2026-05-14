<script setup lang="ts">
import { computed, ref } from 'vue'
import TextInput from '../components/TextInput.vue'

type RegisteredUser = {
  id: string
  email: string
  createdAt: string
}

const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const touched = ref({ email: false, password: false, confirmPassword: false })
const submitted = ref(false)
const isSubmitting = ref(false)
const registeredUser = ref<RegisteredUser | null>(null)
const error = ref<string | null>(null)

const emailError = computed(() => {
  if (!touched.value.email && !submitted.value) return ''
  if (!email.value) return 'Email is required.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) return 'Please enter a valid email address.'
  return ''
})

const passwordError = computed(() => {
  if (!touched.value.password && !submitted.value) return ''
  if (!password.value) return 'Password is required.'
  if (password.value.length < 9) return 'Password must be at least 9 characters.'
  return ''
})

const confirmPasswordError = computed(() => {
  if (!touched.value.confirmPassword && !submitted.value) return ''
  if (!confirmPassword.value) return 'Please confirm your password.'
  if (confirmPassword.value !== password.value) return 'Passwords must match.'
  return ''
})

const hasErrors = computed(() => !!emailError.value || !!passwordError.value || !!confirmPasswordError.value)

function onBlur(field: keyof typeof touched.value) {
  touched.value[field] = true
}

async function onSubmit(e: Event) {
  e.preventDefault()
  submitted.value = true
  touched.value = { email: true, password: true, confirmPassword: true }

  if (hasErrors.value) return

  try {
    isSubmitting.value = true
    const response = await fetch('http://localhost:3000/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: email.value, password: password.value }),
    })

    const result = await response.json().catch(() => ({ error: 'unknown' }))

    if (!response.ok) {
      throw new Error(result.error || `Server responded ${response.status}`)
    }

    registeredUser.value = result.user
    error.value = null
    password.value = ''
    confirmPassword.value = ''
  } catch (err) {
    console.error('Error registering user', err)
    registeredUser.value = null
    error.value = (err as Error).message
    password.value = ''
    confirmPassword.value = ''
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <div class="input-example">
    <h1>Register</h1>

    <p>Create a user by sending an email and password to the Deno backend. The backend hashes the password before storing it in Deno KV.</p>

    <p v-if="error" class="error">Registration failed: {{ error }}</p>

    <div v-if="registeredUser">
      <h2>Registered user</h2>
      <p><strong>Email:</strong> {{ registeredUser.email }}</p>
      <p><small>Created at {{ new Date(registeredUser.createdAt).toLocaleTimeString() }}</small></p>
    </div>

    <form @submit="onSubmit" novalidate>
      <TextInput label="Email" v-model="email" placeholder="you@example.com" @blur="onBlur('email')" />
      <div class="validation">
        <small class="error" v-if="emailError">{{ emailError }}</small>
      </div>

      <TextInput label="Password" v-model="password" type="password" placeholder="At least 9 characters" :show-clear="false" @blur="onBlur('password')" />
      <div class="validation">
        <small class="error" v-if="passwordError">{{ passwordError }}</small>
      </div>

      <TextInput label="Confirm password" v-model="confirmPassword" type="password" placeholder="Repeat password" :show-clear="false" @blur="onBlur('confirmPassword')" />
      <div class="validation">
        <small class="error" v-if="confirmPasswordError">{{ confirmPasswordError }}</small>
      </div>

      <button type="submit" :disabled="isSubmitting">Register</button>
    </form>
  </div>
</template>
