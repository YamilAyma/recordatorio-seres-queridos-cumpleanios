<script setup>
/**
 * BirthdayListView - Lista de todos los cumpleaños (RF04, RF05, RF06, RF07)
 * @component
 */
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useBirthdayStore } from '@/stores/birthdayStore'
import { useTranslation } from '@/composables/useTranslation'
import BirthdayCard from '@/components/BirthdayCard.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import BaseInput from '@/components/ui/BaseInput.vue'
import BaseModal from '@/components/ui/BaseModal.vue'
import { PhArrowLeft, PhPlus, PhMagnifyingGlass } from '@phosphor-icons/vue'

const router = useRouter()
const store = useBirthdayStore()
const { t } = useTranslation()

// Estado local para el modal de eliminación
const showDeleteModal = ref(false)
const contactToDelete = ref(null)
const isDeleting = ref(false)

onMounted(() => {
  store.loadContacts()
})

function handleSearch(query) {
  store.setSearchQuery(query)
}

function handleAddNew() {
  store.resetForm()
  router.push('/nuevo')
}

function handleEdit(contact) {
  store.editContact(contact)
  router.push(`/editar/${contact.id}`)
}

function handleDeleteClick(contact) {
  contactToDelete.value = contact
  showDeleteModal.value = true
}

async function confirmDelete() {
  if (!contactToDelete.value) return
  
  isDeleting.value = true
  await store.deleteContact(contactToDelete.value.id)
  isDeleting.value = false
  showDeleteModal.value = false
  contactToDelete.value = null
}

function cancelDelete() {
  showDeleteModal.value = false
  contactToDelete.value = null
}

function goBack() {
  router.push('/')
}
</script>

<template>
  <div class="birthday-list">
    <!-- Header -->
    <header class="birthday-list__header">
      <button class="birthday-list__back" @click="goBack" :aria-label="t('accessibility.goBack')">
        <PhArrowLeft :size="20" weight="bold" />
      </button>
      <h1 class="birthday-list__title">{{ t('list.title') }}</h1>
      <button class="birthday-list__add" @click="handleAddNew">
        <PhPlus :size="20" weight="bold" />
      </button>
    </header>

    <!-- Buscador -->
    <div class="birthday-list__search">
      <BaseInput
        :model-value="store.searchQuery"
        :placeholder="t('list.searchPlaceholder')"
        @update:model-value="handleSearch"
      />
    </div>

    <!-- Lista -->
    <main class="birthday-list__content">
      <!-- Loading -->
      <div v-if="store.isLoading" class="birthday-list__loading">
        <div class="birthday-list__spinner"></div>
      </div>

      <!-- Lista vacía -->
      <div v-else-if="store.filteredContacts.length === 0" class="birthday-list__empty">
        <PhMagnifyingGlass :size="48" weight="duotone" class="birthday-list__empty-icon" />
        <p v-if="store.searchQuery">
          {{ t('list.emptySearch', { query: store.searchQuery }) }}
        </p>
        <p v-else>{{ t('list.empty') }}</p>
        <BaseButton v-if="!store.searchQuery" @click="handleAddNew">
          {{ t('nav.add') }}
        </BaseButton>
      </div>

      <!-- Lista de cumpleaños -->
      <TransitionGroup v-else name="list" tag="div" class="birthday-list__items">
        <BirthdayCard
          v-for="contact in store.filteredContacts"
          :key="contact.id"
          :contact="contact"
          compact
          @click="handleEdit"
          @edit="handleEdit"
          @delete="handleDeleteClick"
        />
      </TransitionGroup>
    </main>

    <!-- Modal de confirmación de eliminación -->
    <BaseModal
      v-model:show="showDeleteModal"
      :title="t('modal.deleteTitle')"
      :message="contactToDelete ? t('modal.deleteMessage', { name: contactToDelete.name }) : ''"
      :confirm-text="t('modal.confirm')"
      :cancel-text="t('modal.cancel')"
      confirm-variant="danger"
      :loading="isDeleting"
      @confirm="confirmDelete"
      @cancel="cancelDelete"
    />
  </div>
</template>

<style scoped>
.birthday-list {
  min-height: 100vh;
  background: var(--color-cream);
}

.birthday-list__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--space-md);
  background: white;
  box-shadow: var(--shadow-soft);
  position: sticky;
  top: 0;
  z-index: 10;
}

.birthday-list__back,
.birthday-list__add {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-beige);
  border: none;
  border-radius: var(--radius-full);
  font-size: 1.2rem;
  cursor: pointer;
  transition: all var(--transition-fast);
}

.birthday-list__back:hover,
.birthday-list__add:hover {
  background: var(--color-mint);
}

.birthday-list__title {
  font-size: var(--font-size-lg);
  color: var(--color-text-primary);
}

.birthday-list__search {
  padding: var(--space-md);
  background: white;
}

.birthday-list__content {
  padding: var(--space-md);
  max-width: 600px;
  margin: 0 auto;
}

/* Loading */
.birthday-list__loading {
  display: flex;
  justify-content: center;
  padding: var(--space-3xl);
}

.birthday-list__spinner {
  width: 40px;
  height: 40px;
  border: 3px solid var(--color-beige);
  border-top-color: var(--color-lavender);
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

/* Empty state */
.birthday-list__empty {
  text-align: center;
  padding: var(--space-3xl) var(--space-md);
}

.birthday-list__empty-icon {
  color: var(--color-lavender);
  display: block;
  margin: 0 auto var(--space-md);
}

.birthday-list__empty p {
  color: var(--color-text-muted);
  margin-bottom: var(--space-lg);
}

/* Lista */
.birthday-list__items {
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
}

/* Animaciones de lista */
.list-enter-active,
.list-leave-active {
  transition: all var(--transition-normal);
}

.list-enter-from,
.list-leave-to {
  opacity: 0;
  transform: translateX(-30px);
}

.list-move {
  transition: transform var(--transition-normal);
}
</style>
