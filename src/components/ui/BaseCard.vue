<script setup>
/**
 * BaseCard - Tarjeta reutilizable con variantes
 * @component
 */
defineProps({
  /** Variante visual: default, elevated, featured */
  variant: {
    type: String,
    default: 'default',
    validator: (v) => ['default', 'elevated', 'featured'].includes(v)
  },
  /** Hacer clic en la tarjeta */
  clickable: {
    type: Boolean,
    default: false
  }
})

defineEmits(['click'])
</script>

<template>
  <div
    :class="[
      'base-card',
      `base-card--${variant}`,
      { 'base-card--clickable': clickable }
    ]"
    :role="clickable ? 'button' : undefined"
    :tabindex="clickable ? 0 : undefined"
    @click="clickable && $emit('click', $event)"
    @keydown.enter="clickable && $emit('click', $event)"
  >
    <slot />
  </div>
</template>

<style scoped>
.base-card {
  background: white;
  border-radius: var(--radius-lg);
  padding: var(--space-lg);
  transition: all var(--transition-fast);
}

.base-card--default {
  box-shadow: var(--shadow-soft);
}

.base-card--elevated {
  box-shadow: var(--shadow-card);
}

.base-card--featured {
  background: linear-gradient(135deg, var(--color-cream), var(--color-beige));
  box-shadow: var(--shadow-card);
  border: var(--border-width) solid var(--color-melon);
}

.base-card--clickable {
  cursor: pointer;
}

.base-card--clickable:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-elevated);
}

.base-card--clickable:focus {
  outline: none;
  box-shadow: var(--shadow-focus);
}
</style>
