<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import TextInput from '../components/TextInput.vue'

type SavedEmail = {
  id: string
  timestamp: string
  input: {
    email: string
  }
}

const email = ref('')
const touched = ref(false)
const submitted = ref(false)
const savedEmail = ref<SavedEmail | null>(null)
const error = ref<string | null>(null)

const emailError = computed(() => {
  if (!touched.value && !submitted.value) return ''
  if (!email.value) return 'Email is required.'
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!re.test(email.value)) return 'Please enter a valid email address.'
  return ''
})

const fetchEmails = async () => {
  try {
    const res = await fetch('http://localhost:3000/input-example')
    if (!res.ok) throw new Error(`GET failed ${res.status}`)
    const response = await res.json() as { status: string; data: SavedEmail | null }
    if (response.status === 'ok') {
      savedEmail.value = response.data
      if (response.data?.input.email) {
        email.value = response.data.input.email
      }
    } else {
      savedEmail.value = null
    }
    error.value = null
  } catch (err) {
    console.error('Unable to fetch saved email', err)
    error.value = (err as Error).message
  }
}

onMounted(() => {
  fetchEmails()
})

function onBlur() {
  touched.value = true
}

async function onSubmit(e: Event) {
  e.preventDefault()
  submitted.value = true
  touched.value = true
  if (!emailError.value) {
    try {
      const response = await fetch('http://localhost:3000/input-example', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.value }),
      })

      if (!response.ok) {
        const errMsg = await response.json().catch(() => ({ error: 'unknown' }))
        throw new Error(`Server responded ${response.status}: ${JSON.stringify(errMsg)}`)
      }

      const result = await response.json()
      alert(`Saved to Deno KV: ${JSON.stringify(result.saved)}`)
      console.log('Deno API result:', result)
      await fetchEmails()
    } catch (err) {
      console.error('Error saving email to Deno KV', err)
      alert(`Failed to save email to backend: ${(err as Error).message}`)
    }
  }
}
</script>

<template>
  <div class="input-example">
    <h1>Email Input Example (Vue)</h1>

    <div>
      <h2>Saved email from Deno KV</h2>
      <p v-if="error" class="error">Failed to load: {{ error }}</p>
      <p v-else-if="!savedEmail">No saved email yet.</p>
      <div v-else>
        <p><strong>Saved email:</strong> {{ savedEmail.input.email }}</p>
        <p><small>Saved at {{ new Date(savedEmail.timestamp).toLocaleTimeString() }}</small></p>
      </div>
    </div>

    <form @submit="onSubmit" novalidate>
      <TextInput label="Email" v-model="email" placeholder="you@example.com" @blur="onBlur" />

      <div class="validation">
        <small class="error" v-if="emailError">{{ emailError }}</small>
      </div>

      <button type="submit">Submit</button>
    </form>
  </div>
</template>
