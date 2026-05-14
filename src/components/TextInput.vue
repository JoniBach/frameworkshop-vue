<script setup lang="ts">
const props = defineProps({
  label: String,
  type: { type: String, default: 'text' },
  modelValue: { type: String, default: '' },
  placeholder: String,
  showClear: { type: Boolean, default: true },
})

const emit = defineEmits(['update:modelValue', 'blur'])

function update(v: string) {
  emit('update:modelValue', v)
}

function onInput(event: Event) {
  update((event.target as HTMLInputElement).value)
}
</script>

<template>
  <div class="text-input">
    <label v-if="label" class="text-input__label">{{ label }}</label>
      <div class="text-input__row">
      <input
        class="text-input__field"
        :type="type"
        :value="modelValue"
        @input="onInput"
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
