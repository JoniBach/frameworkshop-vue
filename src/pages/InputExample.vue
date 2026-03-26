<script setup lang="ts">
import { ref, computed } from 'vue'
import TextInput from '../components/TextInput.vue'

const email = ref('')
const touched = ref(false)
const submitted = ref(false)

const emailError = computed(() => {
  if (!touched.value && !submitted.value) return ''
  if (!email.value) return 'Email is required.'
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!re.test(email.value)) return 'Please enter a valid email address.'
  return ''
})

function onBlur() {
  touched.value = true
}

function onSubmit(e: Event) {
  e.preventDefault()
  submitted.value = true
  touched.value = true
  if (!emailError.value) {
    // demo: show value
    alert(`Submitted: ${email.value}`)
    console.log('Submitted:', email.value)
  }
}
</script>

<template>
  <div class="input-example">
    <h1>Email Input Example (Vue)</h1>

    <form @submit="onSubmit" novalidate>
      <TextInput label="Email" v-model="email" placeholder="you@example.com" @blur="onBlur" />

      <div class="validation">
        <small class="error" v-if="emailError">{{ emailError }}</small>
      </div>

      <button type="submit">Submit</button>
    </form>
  </div>
</template>
