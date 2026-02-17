<script setup lang="ts">
import { ref } from 'vue'
import TextInput from '../components/TextInput.vue'

const value = ref('')
</script>

<template>
  <div class="input-example">
    <h1>Input Example</h1>
    <TextInput label="Your name" v-model="value" placeholder="Type a name" />
    <p>Current value: <span v-if="value">{{ value }}</span><em v-else>(empty)</em></p>
  </div>
</template>
