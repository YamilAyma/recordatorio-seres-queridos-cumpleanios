<script setup>
/**
 * BirthdayCard - Tarjeta destacada del próximo cumpleaños (RF03)
 * @component
 */
import { computed } from 'vue'
import { useTranslation } from '@/composables/useTranslation'
import { useBirthdayStore } from '@/stores/birthdayStore'
import BaseCard from './ui/BaseCard.vue'
import { PhCake, PhConfetti, PhPencilSimple, PhTrash } from '@phosphor-icons/vue'

const props = defineProps({
  contact: {
    type: Object,
    required: true
  },
  /** Versión compacta para la lista */
  compact: {
    type: Boolean,
    default: false
  }
})

defineEmits(['click', 'edit', 'delete'])

const { t, getMonths } = useTranslation()
const store = useBirthdayStore()

const daysUntil = computed(() => store.getDaysUntil(props.contact))
const age = computed(() => store.getAge(props.contact))
const nextAge = computed(() => age.value + 1)

const monthName = computed(() => {
  const months = getMonths()
  return months[props.contact.birthMonth - 1]
})

const formattedDate = computed(() => {
  return `${props.contact.birthDay} de ${monthName.value}`
})

const daysLabel = computed(() => {
  const days = daysUntil.value
  if (days === 0) return t('dashboard.today')
  if (days === 1) return t('dashboard.tomorrow')
  return t('dashboard.daysRemaining', { days })
})

const ageLabel = computed(() => {
  const days = daysUntil.value
  if (days === 0) {
    return t('dashboard.turnsYearsToday', { age: nextAge.value })
  }
  return t('dashboard.turnsYears', { age: nextAge.value })
})

const isToday = computed(() => daysUntil.value === 0)
const isSoon = computed(() => daysUntil.value <= 7)
</script>

<template>
  <BaseCard 
    :variant="compact ? 'default' : 'featured'"
    :class="[
      'birthday-card',
      { 
        'birthday-card--compact': compact,
        'birthday-card--today': isToday,
        'birthday-card--soon': isSoon && !isToday
      }
    ]"
    clickable
    @click="$emit('click', contact)"
  >
    <!-- Versión destacada (Dashboard) -->
    <template v-if="!compact">
      <div class="birthday-card__badge" v-if="isToday">
        <PhCake :size="40" weight="duotone" />
      </div>
      <div class="birthday-card__badge birthday-card__badge--soon" v-else-if="isSoon">
        <PhConfetti :size="40" weight="duotone" />
      </div>
      
      <div class="birthday-card__content">
        <span class="birthday-card__label">{{ t('dashboard.nextBirthday') }}</span>
        <h2 class="birthday-card__name">{{ contact.name }}</h2>
        <p class="birthday-card__date">{{ formattedDate }}</p>
        <p class="birthday-card__age">{{ ageLabel }}</p>
      </div>
      
      <div class="birthday-card__countdown" :class="{ 'birthday-card__countdown--today': isToday }">
        {{ daysLabel }}
      </div>
    </template>

    <!-- Versión compacta (Lista) -->
    <template v-else>
      <div class="birthday-card__row">
        <div class="birthday-card__info">
          <h3 class="birthday-card__name birthday-card__name--compact">
            {{ contact.name }}
          </h3>
          <p class="birthday-card__date birthday-card__date--compact">
            {{ formattedDate }} · {{ t('list.age', { age }) }}
          </p>
        </div>
        
        <div class="birthday-card__meta">
          <span 
            class="birthday-card__days"
            :class="{ 
              'birthday-card__days--today': isToday,
              'birthday-card__days--soon': isSoon 
            }"
          >
            {{ isToday ? t('card.today') : daysUntil === 1 ? t('card.daysLeftOne') : t('card.daysLeft', { days: daysUntil }) }}
          </span>
        </div>
      </div>
      
      <div class="birthday-card__actions">
        <button 
          class="birthday-card__action" 
          @click.stop="$emit('edit', contact)"
          :aria-label="t('actions.edit')"
        >
          <PhPencilSimple :size="18" weight="bold" />
        </button>
        <button 
          class="birthday-card__action birthday-card__action--delete" 
          @click.stop="$emit('delete', contact)"
          :aria-label="t('actions.delete')"
        >
          <PhTrash :size="18" weight="bold" />
        </button>
      </div>
    </template>
  </BaseCard>
</template>

<style scoped>
.birthday-card {
  position: relative;
  overflow: visible;
}

/* Badge de celebración */
.birthday-card__badge {
  position: absolute;
  top: -16px;
  right: -8px;
  color: var(--color-melon);
  animation: bounce 1s ease infinite;
}

.birthday-card__badge--soon {
  animation: pulse 2s ease infinite;
}

@keyframes bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-8px); }
}

/* Contenido principal */
.birthday-card__content {
  text-align: center;
  padding: var(--space-lg) 0;
}

.birthday-card__label {
  font-size: var(--font-size-sm);
  color: var(--color-text-muted);
  text-transform: uppercase;
  letter-spacing: 0.1em;
}

.birthday-card__name {
  font-size: var(--font-size-2xl);
  color: var(--color-text-primary);
  margin: var(--space-sm) 0;
}

.birthday-card__name--compact {
  font-size: var(--font-size-lg);
  margin: 0;
}

.birthday-card__date {
  font-size: var(--font-size-lg);
  color: var(--color-text-secondary);
  margin: 0;
}

.birthday-card__date--compact {
  font-size: var(--font-size-sm);
  color: var(--color-text-muted);
}

.birthday-card__age {
  font-size: var(--font-size-md);
  color: var(--color-lavender-dark);
  margin-top: var(--space-xs);
}

/* Countdown */
.birthday-card__countdown {
  display: inline-block;
  padding: var(--space-sm) var(--space-lg);
  background: var(--color-mint);
  border-radius: var(--radius-full);
  font-size: var(--font-size-md);
  font-weight: var(--font-weight-medium);
  color: var(--color-text-primary);
  margin-top: var(--space-md);
}

.birthday-card__countdown--today {
  background: linear-gradient(135deg, var(--color-melon), var(--color-lavender));
  animation: pulse 2s ease infinite;
}

/* Versión compacta */
.birthday-card--compact {
  padding: var(--space-md);
}

.birthday-card__row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.birthday-card__info {
  flex: 1;
}

.birthday-card__days {
  font-size: var(--font-size-sm);
  padding: var(--space-xs) var(--space-sm);
  background: var(--color-beige);
  border-radius: var(--radius-full);
  color: var(--color-text-secondary);
}

.birthday-card__days--soon {
  background: var(--color-mint);
  color: var(--color-text-primary);
}

.birthday-card__days--today {
  background: var(--color-melon);
  font-weight: var(--font-weight-medium);
}

/* Acciones */
.birthday-card__actions {
  display: flex;
  gap: var(--space-sm);
  margin-top: var(--space-sm);
  padding-top: var(--space-sm);
  border-top: 1px solid var(--color-beige);
}

.birthday-card__action {
  flex: 1;
  padding: var(--space-xs);
  background: transparent;
  border: none;
  border-radius: var(--radius-sm);
  font-size: var(--font-size-md);
  cursor: pointer;
  transition: background var(--transition-fast);
}

.birthday-card__action:hover {
  background: var(--color-beige);
}

.birthday-card__action--delete:hover {
  background: var(--color-error);
}

/* Estados especiales */
.birthday-card--today {
  border-color: var(--color-melon);
}

.birthday-card--soon:not(.birthday-card--today) {
  border-color: var(--color-mint);
}
</style>
