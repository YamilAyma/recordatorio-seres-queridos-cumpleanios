<script setup>
/**
 * DashboardView - Vista principal con tarjeta destacada (RF03)
 * @component
 */
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useBirthdayStore } from '@/stores/birthdayStore'
import { useTranslation } from '@/composables/useTranslation'
import BirthdayCard from '@/components/BirthdayCard.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import BaseCard from '@/components/ui/BaseCard.vue'
import { PhHouse, PhCake, PhPlus, PhHeartStraight } from '@phosphor-icons/vue'

// Inyección de dependencias
const router = useRouter()
const store = useBirthdayStore()
const { t } = useTranslation()

// Carga de datos
onMounted(() => {
  store.loadContacts()
})

function handleAddNew() {
  store.resetForm()
  router.push('/nuevo')
}

function handleViewAll() {
  router.push('/cumpleanos')
}

function handleCardClick(contact) {
  store.editContact(contact)
  router.push(`/editar/${contact.id}`)
}
</script>

<template>
  <div class="dashboard">
    <!-- Header -->
    <header class="dashboard__header">
      <h1 class="dashboard__title">{{ t('app.title') }}</h1>
      <p class="dashboard__subtitle">{{ t('app.subtitle') }}</p>
    </header>

    <!-- Contenido principal -->
    <main class="dashboard__content">
      <!-- Estado de carga -->
      <div v-if="store.isLoading" class="dashboard__loading">
        <div class="dashboard__spinner"></div>
      </div>

      <!-- Sin cumpleaños -->
      <BaseCard v-else-if="!store.nextBirthday" variant="elevated" class="dashboard__empty">
        <div class="dashboard__empty-content">
          <PhHeartStraight :size="64" weight="duotone" class="dashboard__empty-icon" />
          <h2>{{ t('dashboard.noBirthdays') }}</h2>
          <p>{{ t('dashboard.addFirst') }}</p>
          <BaseButton @click="handleAddNew">
            {{ t('nav.add') }}
          </BaseButton>
        </div>
      </BaseCard>

      <!-- Próximo cumpleaños -->
      <template v-else>
        <BirthdayCard 
          :contact="store.nextBirthday" 
          @click="handleCardClick"
        />

        <!-- Acciones rápidas -->
        <div class="dashboard__actions">
          <BaseButton variant="secondary" @click="handleViewAll">
            {{ t('dashboard.viewAll') }} ({{ store.totalContacts }})
          </BaseButton>
          <BaseButton @click="handleAddNew">
            {{ t('nav.add') }}
          </BaseButton>
        </div>
      </template>
    </main>

    <!-- Navegación inferior -->
    <nav class="dashboard__nav">
      <router-link to="/" class="dashboard__nav-item dashboard__nav-item--active">
        <PhHouse :size="24" weight="duotone" />
        <span>{{ t('nav.home') }}</span>
      </router-link>
      <router-link to="/cumpleanos" class="dashboard__nav-item">
        <PhCake :size="24" weight="duotone" />
        <span>{{ t('nav.list') }}</span>
      </router-link>
      <router-link to="/nuevo" class="dashboard__nav-item">
        <PhPlus :size="24" weight="duotone" />
        <span>{{ t('nav.add') }}</span>
      </router-link>
    </nav>
  </div>
</template>

<style scoped>
.dashboard {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  padding-bottom: 80px;
}

.dashboard__header {
  text-align: center;
  padding: var(--space-2xl) var(--space-md) var(--space-xl);
  background: linear-gradient(180deg, var(--color-beige) 0%, var(--color-cream) 100%);
}

.dashboard__title {
  font-size: var(--font-size-2xl);
  color: var(--color-text-primary);
  margin-bottom: var(--space-xs);
}

.dashboard__subtitle {
  font-size: var(--font-size-md);
  color: var(--color-text-muted);
  margin: 0;
}

.dashboard__content {
  flex: 1;
  padding: var(--space-lg);
  max-width: 600px;
  margin: 0 auto;
  width: 100%;
}

/* Loading */
.dashboard__loading {
  display: flex;
  justify-content: center;
  padding: var(--space-3xl);
}

.dashboard__spinner {
  width: 40px;
  height: 40px;
  border: 3px solid var(--color-beige);
  border-top-color: var(--color-lavender);
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

/* Empty state */
.dashboard__empty {
  text-align: center;
}

.dashboard__empty-content {
  padding: var(--space-xl);
  display: flex;
  flex-direction: column;
  align-items: center;
}

.dashboard__empty-icon {
  color: var(--color-melon);
  display: block;
  margin: 0 auto;
}

.dashboard__empty-content h2 {
  font-size: var(--font-size-xl);
  margin-bottom: var(--space-xs);
}

.dashboard__empty-content p {
  color: var(--color-text-muted);
  margin-bottom: var(--space-lg);
}

/* Actions */
.dashboard__actions {
  display: flex;
  gap: var(--space-md);
  margin-top: var(--space-xl);
}

.dashboard__actions > * {
  flex: 1;
}

/* Navigation */
.dashboard__nav {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  display: flex;
  justify-content: space-around;
  background: white;
  padding: var(--space-sm) 0;
  box-shadow: 0 -4px 20px rgba(0, 0, 0, 0.08);
  border-top-left-radius: var(--radius-lg);
  border-top-right-radius: var(--radius-lg);
}

.dashboard__nav-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-xs);
  padding: var(--space-sm) var(--space-md);
  color: var(--color-text-muted);
  font-size: var(--font-size-xs);
  text-decoration: none;
  border-radius: var(--radius-md);
  transition: all var(--transition-fast);
}

.dashboard__nav-item:hover,
.dashboard__nav-item--active {
  color: var(--color-text-primary);
  background: var(--color-beige);
}


</style>
