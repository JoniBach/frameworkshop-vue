<script setup lang="ts">
import { defineProps, defineEmits } from 'vue'

const props = defineProps({
  label: String,
  modelValue: { type: String, default: '' },
  placeholder: String,
  showClear: { type: Boolean, default: true },
})

const emit = defineEmits(['update:modelValue', 'blur'])

function update(v: string) {
  emit('update:modelValue', v)
}
</script>

<template>
  <div class="text-input">
    <label v-if="label" class="text-input__label">{{ label }}</label>
      <div class="text-input__row">
      <input
        class="text-input__field"
        :value="modelValue"
        @input="update($event.target.value)"
        @blur="$emit('blur')"
        :placeholder="placeholder"
      />
      <button
        v-if="showClear && modelValue"
        type="button"
        class="text-input__clear"
        @click="update('')"
        aria-label="Clear input"
      >
        ×
      </button>
    </div>
  </div>
</template>
