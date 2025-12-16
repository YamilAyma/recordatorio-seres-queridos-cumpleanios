<script setup>
/**
 * ProgressIndicator - Indicador de progreso para el flujo de registro (RNF05)
 * @component
 */
import { computed } from 'vue'
import { useTranslation } from '@/composables/useTranslation'

const props = defineProps({
  current: {
    type: Number,
    required: true
  },
  total: {
    type: Number,
    required: true
  }
})

const { t } = useTranslation()

const steps = computed(() => {
  return Array.from({ length: props.total }, (_, i) => ({
    number: i + 1,
    isActive: i + 1 === props.current,
    isCompleted: i + 1 < props.current
  }))
})

const progressPercent = computed(() => {
  return ((props.current - 1) / (props.total - 1)) * 100
})
</script>

<template>
  <div class="progress-indicator">
    <span class="progress-indicator__label">
      {{ t('register.step', { current, total }) }}
    </span>
    
    <div class="progress-indicator__bar">
      <div 
        class="progress-indicator__fill" 
        :style="{ width: `${progressPercent}%` }"
      ></div>
      
      <div class="progress-indicator__steps">
        <div
          v-for="step in steps"
          :key="step.number"
          :class="[
            'progress-indicator__step',
            {
              'progress-indicator__step--active': step.isActive,
              'progress-indicator__step--completed': step.isCompleted
            }
          ]"
        >
          <span v-if="step.isCompleted" class="progress-indicator__check">✓</span>
          <span v-else>{{ step.number }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.progress-indicator {
  width: 100%;
  max-width: 300px;
  margin: 0 auto;
}

.progress-indicator__label {
  display: block;
  text-align: center;
  font-size: var(--font-size-sm);
  color: var(--color-text-muted);
  margin-bottom: var(--space-md);
}

.progress-indicator__bar {
  position: relative;
  height: 4px;
  background: var(--color-beige);
  border-radius: var(--radius-full);
}

.progress-indicator__fill {
  position: absolute;
  top: 0;
  left: 0;
  height: 100%;
  background: linear-gradient(90deg, var(--color-melon), var(--color-lavender));
  border-radius: var(--radius-full);
  transition: width var(--transition-slow);
}

.progress-indicator__steps {
  position: absolute;
  top: 50%;
  left: 0;
  right: 0;
  display: flex;
  justify-content: space-between;
  transform: translateY(-50%);
}

.progress-indicator__step {
  width: 28px;
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-cream);
  border: 2px solid var(--color-beige);
  border-radius: 50%;
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
  color: var(--color-text-muted);
  transition: all var(--transition-fast);
}

.progress-indicator__step--active {
  background: var(--color-lavender);
  border-color: var(--color-lavender);
  color: var(--color-text-primary);
  transform: scale(1.1);
}

.progress-indicator__step--completed {
  background: var(--color-mint);
  border-color: var(--color-mint);
  color: var(--color-text-primary);
}

.progress-indicator__check {
  font-size: var(--font-size-xs);
}
</style>
