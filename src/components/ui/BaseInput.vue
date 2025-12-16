<script setup>
/**
 * BaseInput - Campo de entrada reutilizable
 * @component
 */
import { computed, ref } from 'vue'

const props = defineProps({
  /** Valor del input (v-model) */
  modelValue: {
    type: [String, Number],
    default: ''
  },
  /** Tipo de input */
  type: {
    type: String,
    default: 'text'
  },
  /** Placeholder */
  placeholder: {
    type: String,
    default: ''
  },
  /** Etiqueta del campo */
  label: {
    type: String,
    default: ''
  },
  /** Texto de ayuda */
  hint: {
    type: String,
    default: ''
  },
  /** Mensaje de error */
  error: {
    type: String,
    default: ''
  },
  /** Deshabilitado */
  disabled: {
    type: Boolean,
    default: false
  },
  /** Campo requerido */
  required: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['update:modelValue', 'focus', 'blur'])

const isFocused = ref(false)

const inputClasses = computed(() => [
  'base-input__field',
  {
    'base-input__field--error': props.error,
    'base-input__field--focused': isFocused.value
  }
])

function handleInput(event) {
  emit('update:modelValue', event.target.value)
}

function handleFocus(event) {
  isFocused.value = true
  emit('focus', event)
}

function handleBlur(event) {
  isFocused.value = false
  emit('blur', event)
}
</script>

<template>
  <div class="base-input">
    <label v-if="label" class="base-input__label">
      {{ label }}
      <span v-if="required" class="base-input__required">*</span>
    </label>
    
    <input
      :type="type"
      :value="modelValue"
      :placeholder="placeholder"
      :disabled="disabled"
      :required="required"
      :class="inputClasses"
      @input="handleInput"
      @focus="handleFocus"
      @blur="handleBlur"
    />
    
    <p v-if="error" class="base-input__error">{{ error }}</p>
    <p v-else-if="hint" class="base-input__hint">{{ hint }}</p>
  </div>
</template>

<style scoped>
.base-input {
  display: flex;
  flex-direction: column;
  gap: var(--space-xs);
  width: 100%;
}

.base-input__label {
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
  font-weight: var(--font-weight-medium);
}

.base-input__required {
  color: var(--color-error);
  margin-left: 2px;
}

.base-input__field {
  width: 100%;
  padding: var(--space-md);
  font-size: var(--font-size-lg);
  font-family: var(--font-family);
  color: var(--color-text-primary);
  background: white;
  border: var(--border-width) solid var(--color-mint);
  border-radius: var(--radius-md);
  outline: none;
  transition: all var(--transition-fast);
}

.base-input__field::placeholder {
  color: var(--color-text-muted);
}

.base-input__field:focus,
.base-input__field--focused {
  border-color: var(--color-lavender);
  box-shadow: var(--shadow-focus);
}

.base-input__field--error {
  border-color: var(--color-error);
}

.base-input__field--error:focus {
  box-shadow: 0 0 0 3px rgba(245, 169, 169, 0.3);
}

.base-input__field:disabled {
  background: var(--color-beige);
  cursor: not-allowed;
  opacity: 0.7;
}

.base-input__hint {
  font-size: var(--font-size-xs);
  color: var(--color-text-muted);
  margin: 0;
}

.base-input__error {
  font-size: var(--font-size-xs);
  color: var(--color-error);
  margin: 0;
}
</style>
