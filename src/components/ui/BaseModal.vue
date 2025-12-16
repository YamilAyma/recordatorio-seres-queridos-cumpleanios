<script setup>
/**
 * BaseModal - Modal de confirmación reutilizable
 * @component
 */
import { watch } from 'vue'
import BaseButton from './BaseButton.vue'

const props = defineProps({
  /** Controla visibilidad del modal */
  show: {
    type: Boolean,
    default: false
  },
  /** Título del modal */
  title: {
    type: String,
    default: ''
  },
  /** Mensaje o descripción */
  message: {
    type: String,
    default: ''
  },
  /** Texto del botón de confirmación */
  confirmText: {
    type: String,
    default: 'Confirmar'
  },
  /** Texto del botón de cancelar */
  cancelText: {
    type: String,
    default: 'Cancelar'
  },
  /** Variante del botón de confirmación */
  confirmVariant: {
    type: String,
    default: 'primary'
  },
  /** Mostrar estado de carga */
  loading: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['confirm', 'cancel', 'update:show'])

// Bloquear scroll del body cuando el modal está abierto
watch(() => props.show, (isOpen) => {
  if (isOpen) {
    document.body.style.overflow = 'hidden'
  } else {
    document.body.style.overflow = ''
  }
})

function handleConfirm() {
  emit('confirm')
}

function handleCancel() {
  emit('cancel')
  emit('update:show', false)
}

function handleOverlayClick(event) {
  if (event.target === event.currentTarget) {
    handleCancel()
  }
}
</script>

<template>
  <Teleport to="body">
    <Transition name="modal">
      <div 
        v-if="show" 
        class="modal-overlay"
        @click="handleOverlayClick"
      >
        <div class="modal-container" role="dialog" aria-modal="true">
          <div class="modal-content">
            <h3 v-if="title" class="modal-title">{{ title }}</h3>
            <p v-if="message" class="modal-message">{{ message }}</p>
            <slot />
          </div>
          
          <div class="modal-actions">
            <BaseButton
              variant="ghost"
              :disabled="loading"
              @click="handleCancel"
            >
              {{ cancelText }}
            </BaseButton>
            <BaseButton
              :variant="confirmVariant"
              :loading="loading"
              @click="handleConfirm"
            >
              {{ confirmText }}
            </BaseButton>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.4);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--space-md);
  z-index: var(--z-modal);
}

.modal-container {
  background: white;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-elevated);
  max-width: 400px;
  width: 100%;
  overflow: hidden;
  animation: slideUp var(--transition-normal) ease-out;
}

.modal-content {
  padding: var(--space-xl);
  text-align: center;
}

.modal-title {
  font-size: var(--font-size-xl);
  color: var(--color-text-primary);
  margin-bottom: var(--space-sm);
}

.modal-message {
  font-size: var(--font-size-md);
  color: var(--color-text-secondary);
  line-height: var(--line-height-relaxed);
  margin: 0;
}

.modal-actions {
  display: flex;
  gap: var(--space-sm);
  padding: var(--space-md) var(--space-xl) var(--space-xl);
  justify-content: center;
}

/* Transiciones */
.modal-enter-active,
.modal-leave-active {
  transition: opacity var(--transition-normal);
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-active .modal-container,
.modal-leave-active .modal-container {
  transition: transform var(--transition-normal);
}

.modal-enter-from .modal-container,
.modal-leave-to .modal-container {
  transform: scale(0.9) translateY(20px);
}
</style>
