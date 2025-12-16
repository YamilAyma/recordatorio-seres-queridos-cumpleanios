<script setup>
/**
 * RegisterView - Flujo de registro secuencial de cumpleaños (RF01, RF06, RNF05)
 * @component
 */
import { ref, computed, onMounted, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useBirthdayStore } from '@/stores/birthdayStore'
import { useTranslation } from '@/composables/useTranslation'
import ProgressIndicator from '@/components/ProgressIndicator.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import BaseInput from '@/components/ui/BaseInput.vue'
import BaseCard from '@/components/ui/BaseCard.vue'
import { PhArrowLeft, PhConfetti } from '@phosphor-icons/vue'

const router = useRouter()
const route = useRoute()
const store = useBirthdayStore()
const { t, getMonths } = useTranslation()

// Estado local
const isSaving = ref(false)
const showSuccess = ref(false)
const errors = ref({
  name: '',
  day: '',
  month: '',
  year: ''
})

// Constantes para los selectores de fecha
const months = getMonths()
const days = Array.from({ length: 31 }, (_, i) => i + 1)
const currentYear = new Date().getFullYear()
const years = Array.from({ length: 120 }, (_, i) => currentYear - i)

// Computed
const isEditing = computed(() => store.isEditing)
const pageTitle = computed(() => 
  isEditing.value ? t('register.editTitle') : t('register.title')
)

// Validaciones por paso
const isStep1Valid = computed(() => {
  return store.registerForm.name.trim().length >= 2
})

const isStep2Valid = computed(() => {
  const { birthDay, birthMonth, birthYear } = store.registerForm
  return birthDay && birthMonth && birthYear
})

const canProceed = computed(() => {
  switch (store.currentStep) {
    case 1: return isStep1Valid.value
    case 2: return isStep2Valid.value
    case 3: return true
    default: return false
  }
})

// Cargar contacto si estamos editando
onMounted(async () => {
  const contactId = route.params.id
  if (contactId) {
    await store.loadContacts()
    const contact = store.contacts.find(c => c.id === parseInt(contactId))
    if (contact) {
      store.editContact(contact)
    } else {
      router.push('/')
    }
  }
})

// Reset al salir
watch(() => route.path, () => {
  if (!route.path.includes('/nuevo') && !route.path.includes('/editar')) {
    store.resetForm()
  }
})

function validateStep1() {
  errors.value.name = ''
  if (!store.registerForm.name.trim()) {
    errors.value.name = t('errors.nameRequired')
    return false
  }
  if (store.registerForm.name.trim().length < 2) {
    errors.value.name = t('errors.nameTooShort')
    return false
  }
  return true
}

function validateStep2() {
  errors.value.day = ''
  errors.value.month = ''
  errors.value.year = ''
  
  if (!store.registerForm.birthDay) {
    errors.value.day = t('errors.dayRequired')
    return false
  }
  if (!store.registerForm.birthMonth) {
    errors.value.month = t('errors.monthRequired')
    return false
  }
  if (!store.registerForm.birthYear) {
    errors.value.year = t('errors.yearRequired')
    return false
  }
  
  // Validar que la fecha no sea futura
  const selectedDate = new Date(
    store.registerForm.birthYear,
    store.registerForm.birthMonth - 1,
    store.registerForm.birthDay
  )
  if (selectedDate > new Date()) {
    errors.value.year = t('errors.futureDate')
    return false
  }
  
  return true
}

function handleNext() {
  if (store.currentStep === 1 && !validateStep1()) return
  if (store.currentStep === 2 && !validateStep2()) return
  
  store.nextStep()
}

function handleBack() {
  store.prevStep()
}

async function handleSave() {
  isSaving.value = true
  const success = await store.saveContact()
  isSaving.value = false
  
  if (success) {
    showSuccess.value = true
  }
}

function handleAddAnother() {
  showSuccess.value = false
  store.resetForm()
}

function handleGoToList() {
  router.push('/cumpleanos')
}

function goBack() {
  if (showSuccess.value) {
    router.push('/')
  } else if (store.currentStep > 1) {
    handleBack()
  } else {
    router.push('/')
  }
}
</script>

<template>
  <div class="register">
    <!-- Header -->
    <header class="register__header">
      <button class="register__back" @click="goBack" :aria-label="t('accessibility.goBack')">
        <PhArrowLeft :size="20" weight="bold" />
      </button>
      <h1 class="register__title">{{ pageTitle }}</h1>
      <div class="register__spacer"></div>
    </header>

    <!-- Éxito -->
    <div v-if="showSuccess" class="register__success">
      <BaseCard variant="elevated" class="register__success-card">
        <PhConfetti :size="64" weight="duotone" class="register__success-icon" />
        <h2>{{ t('register.success.title') }}</h2>
        <p>{{ t('register.success.message') }}</p>
        
        <div class="register__success-actions">
          <BaseButton variant="secondary" @click="handleAddAnother">
            {{ t('register.success.addAnother') }}
          </BaseButton>
          <BaseButton @click="handleGoToList">
            {{ t('register.success.goToList') }}
          </BaseButton>
        </div>
      </BaseCard>
    </div>

    <!-- Flujo de registro -->
    <main v-else class="register__content">
      <ProgressIndicator 
        :current="store.currentStep" 
        :total="store.totalSteps" 
      />

      <div class="register__step">
        <Transition name="slide" mode="out-in">
          <!-- Paso 1: Nombre -->
          <div v-if="store.currentStep === 1" key="step1" class="register__step-content">
            <h2 class="register__step-title">{{ t('register.stepName.title') }}</h2>
            <p class="register__step-subtitle">{{ t('register.stepName.subtitle') }}</p>
            
            <BaseInput
              v-model="store.registerForm.name"
              :placeholder="t('register.stepName.placeholder')"
              :hint="t('register.stepName.hint')"
              :error="errors.name"
              autofocus
            />
          </div>

          <!-- Paso 2: Fecha -->
          <div v-else-if="store.currentStep === 2" key="step2" class="register__step-content">
            <h2 class="register__step-title">{{ t('register.stepBirthday.title') }}</h2>
            <p class="register__step-subtitle">{{ t('register.stepBirthday.subtitle') }}</p>
            
            <div class="register__date-fields">
              <div class="register__date-field">
                <label class="register__date-label">{{ t('register.stepBirthday.day') }}</label>
                <select 
                  v-model="store.registerForm.birthDay"
                  class="register__select"
                  :class="{ 'register__select--error': errors.day }"
                >
                  <option :value="null">--</option>
                  <option v-for="day in days" :key="day" :value="day">{{ day }}</option>
                </select>
                <span v-if="errors.day" class="register__error">{{ errors.day }}</span>
              </div>

              <div class="register__date-field register__date-field--month">
                <label class="register__date-label">{{ t('register.stepBirthday.month') }}</label>
                <select 
                  v-model="store.registerForm.birthMonth"
                  class="register__select"
                  :class="{ 'register__select--error': errors.month }"
                >
                  <option :value="null">--</option>
                  <option v-for="(month, index) in months" :key="index" :value="index + 1">
                    {{ month }}
                  </option>
                </select>
                <span v-if="errors.month" class="register__error">{{ errors.month }}</span>
              </div>

              <div class="register__date-field">
                <label class="register__date-label">{{ t('register.stepBirthday.year') }}</label>
                <select 
                  v-model="store.registerForm.birthYear"
                  class="register__select"
                  :class="{ 'register__select--error': errors.year }"
                >
                  <option :value="null">--</option>
                  <option v-for="year in years" :key="year" :value="year">{{ year }}</option>
                </select>
                <span v-if="errors.year" class="register__error">{{ errors.year }}</span>
              </div>
            </div>
          </div>

          <!-- Paso 3: Notas -->
          <div v-else-if="store.currentStep === 3" key="step3" class="register__step-content">
            <h2 class="register__step-title">{{ t('register.stepNotes.title') }}</h2>
            <p class="register__step-subtitle">{{ t('register.stepNotes.subtitle') }}</p>
            
            <textarea
              v-model="store.registerForm.notes"
              :placeholder="t('register.stepNotes.placeholder')"
              class="register__textarea"
              rows="4"
            ></textarea>
            <p class="register__hint">{{ t('register.stepNotes.hint') }}</p>
          </div>
        </Transition>
      </div>

      <!-- Acciones -->
      <div class="register__actions">
        <BaseButton 
          v-if="store.currentStep > 1"
          variant="ghost" 
          @click="handleBack"
        >
          {{ t('register.actions.back') }}
        </BaseButton>
        <div v-else></div>
        
        <BaseButton 
          v-if="store.currentStep < store.totalSteps"
          :disabled="!canProceed"
          @click="handleNext"
        >
          {{ t('register.actions.next') }}
        </BaseButton>
        
        <BaseButton 
          v-else
          :loading="isSaving"
          @click="handleSave"
        >
          {{ isSaving ? t('register.actions.saving') : t('register.actions.finish') }}
        </BaseButton>
      </div>
    </main>
  </div>
</template>

<style scoped>
.register {
  min-height: 100vh;
  background: var(--color-cream);
  display: flex;
  flex-direction: column;
}

.register__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--space-md);
  background: white;
  box-shadow: var(--shadow-soft);
}

.register__back {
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

.register__back:hover {
  background: var(--color-mint);
}

.register__title {
  font-size: var(--font-size-lg);
  color: var(--color-text-primary);
}

.register__spacer {
  width: 40px;
}

.register__content {
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: var(--space-xl) var(--space-md);
  max-width: 500px;
  margin: 0 auto;
  width: 100%;
}

/* Step */
.register__step {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: var(--space-xl) 0;
}

.register__step-content {
  text-align: center;
}

.register__step-title {
  font-size: var(--font-size-xl);
  color: var(--color-text-primary);
  margin-bottom: var(--space-xs);
}

.register__step-subtitle {
  font-size: var(--font-size-md);
  color: var(--color-text-muted);
  margin-bottom: var(--space-xl);
}

/* Date fields */
.register__date-fields {
  display: flex;
  gap: var(--space-md);
  justify-content: center;
}

.register__date-field {
  flex: 1;
  max-width: 100px;
  text-align: left;
}

.register__date-field--month {
  max-width: 140px;
}

.register__date-label {
  display: block;
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
  margin-bottom: var(--space-xs);
}

.register__select {
  width: 100%;
  padding: var(--space-sm) var(--space-md);
  font-size: var(--font-size-md);
  font-family: var(--font-family);
  color: var(--color-text-primary);
  background: white;
  border: var(--border-width) solid var(--color-mint);
  border-radius: var(--radius-md);
  cursor: pointer;
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%237A7A7A' d='M6 8L1 3h10z'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 12px center;
}

.register__select:focus {
  outline: none;
  border-color: var(--color-lavender);
  box-shadow: var(--shadow-focus);
}

.register__select--error {
  border-color: var(--color-error);
}

.register__error {
  display: block;
  font-size: var(--font-size-xs);
  color: var(--color-error);
  margin-top: var(--space-xs);
}

/* Textarea */
.register__textarea {
  width: 100%;
  padding: var(--space-md);
  font-size: var(--font-size-md);
  font-family: var(--font-family);
  color: var(--color-text-primary);
  background: white;
  border: var(--border-width) solid var(--color-mint);
  border-radius: var(--radius-md);
  resize: vertical;
  min-height: 120px;
}

.register__textarea:focus {
  outline: none;
  border-color: var(--color-lavender);
  box-shadow: var(--shadow-focus);
}

.register__textarea::placeholder {
  color: var(--color-text-muted);
}

.register__hint {
  font-size: var(--font-size-xs);
  color: var(--color-text-muted);
  text-align: left;
  margin-top: var(--space-sm);
}

/* Actions */
.register__actions {
  display: flex;
  justify-content: space-between;
  gap: var(--space-md);
  padding-top: var(--space-lg);
}

/* Success */
.register__success {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--space-lg);
}

.register__success-card {
  text-align: center;
  padding: var(--space-2xl);
  max-width: 400px;
  width: 100%;
}

.register__success-icon {
  color: var(--color-lavender);
  display: block;
  margin: 0 auto var(--space-md);
  animation: bounce 1s ease infinite;
}

.register__success-card h2 {
  font-size: var(--font-size-xl);
  margin-bottom: var(--space-xs);
}

.register__success-card p {
  color: var(--color-text-muted);
  margin-bottom: var(--space-xl);
}

.register__success-actions {
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
}

/* Transiciones */
.slide-enter-active,
.slide-leave-active {
  transition: all var(--transition-normal);
}

.slide-enter-from {
  opacity: 0;
  transform: translateX(30px);
}

.slide-leave-to {
  opacity: 0;
  transform: translateX(-30px);
}

@keyframes bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}
</style>
