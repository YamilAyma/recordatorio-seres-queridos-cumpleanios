<script setup>
/**
 * BaseButton - Botón reutilizable con variantes de estilo
 * @component
 */
import { computed } from 'vue'

const props = defineProps({
  /** Variante visual: primary, secondary, ghost, danger */
  variant: {
    type: String,
    default: 'primary',
    validator: (v) => ['primary', 'secondary', 'ghost', 'danger'].includes(v)
  },
  /** Tamaño: sm, md, lg */
  size: {
    type: String,
    default: 'md',
    validator: (v) => ['sm', 'md', 'lg'].includes(v)
  },
  /** Deshabilitado */
  disabled: {
    type: Boolean,
    default: false
  },
  /** Mostrar estado de carga */
  loading: {
    type: Boolean,
    default: false
  },
  /** Ancho completo */
  block: {
    type: Boolean,
    default: false
  }
})

defineEmits(['click'])

const classes = computed(() => [
  'base-button',
  `base-button--${props.variant}`,
  `base-button--${props.size}`,
  {
    'base-button--block': props.block,
    'base-button--loading': props.loading,
    'base-button--disabled': props.disabled
  }
])
</script>

<template>
  <button
    :class="classes"
    :disabled="disabled || loading"
    @click="$emit('click', $event)"
  >
    <span v-if="loading" class="base-button__loader"></span>
    <span v-else class="base-button__content">
      <slot />
    </span>
  </button>
</template>

<style scoped>
.base-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-sm);
  border: none;
  border-radius: var(--radius-full);
  font-family: var(--font-family);
  font-weight: var(--font-weight-medium);
  cursor: pointer;
  transition: all var(--transition-fast);
  text-decoration: none;
}

/* Tamaños */
.base-button--sm {
  padding: var(--space-xs) var(--space-md);
  font-size: var(--font-size-sm);
  min-height: 32px;
}

.base-button--md {
  padding: var(--space-sm) var(--space-lg);
  font-size: var(--font-size-md);
  min-height: 44px;
}

.base-button--lg {
  padding: var(--space-md) var(--space-xl);
  font-size: var(--font-size-lg);
  min-height: 52px;
}

/* Variantes */
.base-button--primary {
  background: linear-gradient(135deg, var(--color-melon), var(--color-lavender));
  color: var(--color-text-primary);
  box-shadow: var(--shadow-soft);
}

.base-button--primary:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: var(--shadow-card);
}

.base-button--secondary {
  background: var(--color-cream);
  color: var(--color-text-primary);
  border: var(--border-width) solid var(--color-mint);
}

.base-button--secondary:hover:not(:disabled) {
  background: var(--color-mint);
}

.base-button--ghost {
  background: transparent;
  color: var(--color-text-secondary);
}

.base-button--ghost:hover:not(:disabled) {
  background: var(--color-beige);
  color: var(--color-text-primary);
}

.base-button--danger {
  background: var(--color-error);
  color: var(--color-text-primary);
}

.base-button--danger:hover:not(:disabled) {
  filter: brightness(0.95);
}

/* Estados */
.base-button--block {
  width: 100%;
}

.base-button--disabled,
.base-button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  transform: none !important;
}

/* Loader */
.base-button__loader {
  width: 18px;
  height: 18px;
  border: 2px solid currentColor;
  border-top-color: transparent;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}
</style>
