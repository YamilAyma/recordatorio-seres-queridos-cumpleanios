/**
 * Store de Pinia para gestión de cumpleaños
 * Centraliza el estado y la lógica de datos (RNF06)
 */
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { contactService } from '@/services/database'

export const useBirthdayStore = defineStore('birthday', () => {
  // ========================================
  // STATE
  // ========================================
  const contacts = ref([])
  const isLoading = ref(false)
  const error = ref(null)
  const searchQuery = ref('')
  
  // Estado del flujo de registro
  const registerForm = ref({
    id: null, // null = nuevo, number = editando
    name: '',
    birthDay: null,
    birthMonth: null,
    birthYear: null,
    notes: ''
  })
  const currentStep = ref(1)
  const totalSteps = 3

  // ========================================
  // GETTERS (Computed)
  // ========================================
  
  /**
   * Contactos ordenados por proximidad de cumpleaños
   */
  const sortedContacts = computed(() => {
    return contactService.sortByUpcomingBirthday([...contacts.value])
  })

  /**
   * Contactos filtrados por búsqueda
   */
  const filteredContacts = computed(() => {
    if (!searchQuery.value.trim()) {
      return sortedContacts.value
    }
    const query = searchQuery.value.toLowerCase()
    return sortedContacts.value.filter(c => 
      c.name.toLowerCase().includes(query)
    )
  })

  /**
   * El próximo cumpleaños (el más cercano)
   */
  const nextBirthday = computed(() => {
    return sortedContacts.value[0] || null
  })

  /**
   * Cantidad total de contactos
   */
  const totalContacts = computed(() => contacts.value.length)

  /**
   * Indica si el formulario está en modo edición
   */
  const isEditing = computed(() => registerForm.value.id !== null)

  // ========================================
  // ACTIONS
  // ========================================

  /**
   * Carga todos los contactos desde la base de datos
   */
  async function loadContacts() {
    isLoading.value = true
    error.value = null
    try {
      contacts.value = await contactService.getAll()
    } catch (e) {
      error.value = e.message
      console.error('[Store] Error loading contacts:', e)
    } finally {
      isLoading.value = false
    }
  }

  /**
   * Guarda o actualiza un contacto
   */
  async function saveContact() {
    isLoading.value = true
    error.value = null
    
    try {
      const contactData = {
        name: registerForm.value.name.trim(),
        birthDay: registerForm.value.birthDay,
        birthMonth: registerForm.value.birthMonth,
        birthYear: registerForm.value.birthYear,
        notes: registerForm.value.notes.trim()
      }

      if (isEditing.value) {
        await contactService.update(registerForm.value.id, contactData)
      } else {
        await contactService.create(contactData)
      }
      
      // Recargar lista y resetear formulario
      await loadContacts()
      resetForm()
      
      return true
    } catch (e) {
      error.value = e.message
      console.error('[Store] Error saving contact:', e)
      return false
    } finally {
      isLoading.value = false
    }
  }

  /**
   * Elimina un contacto
   * @param {number} id 
   */
  async function deleteContact(id) {
    isLoading.value = true
    error.value = null
    
    try {
      await contactService.delete(id)
      await loadContacts()
      return true
    } catch (e) {
      error.value = e.message
      console.error('[Store] Error deleting contact:', e)
      return false
    } finally {
      isLoading.value = false
    }
  }

  /**
   * Prepara el formulario para editar un contacto
   * @param {Object} contact 
   */
  function editContact(contact) {
    registerForm.value = {
      id: contact.id,
      name: contact.name,
      birthDay: contact.birthDay,
      birthMonth: contact.birthMonth,
      birthYear: contact.birthYear,
      notes: contact.notes || ''
    }
    currentStep.value = 1
  }

  /**
   * Resetea el formulario de registro
   */
  function resetForm() {
    registerForm.value = {
      id: null,
      name: '',
      birthDay: null,
      birthMonth: null,
      birthYear: null,
      notes: ''
    }
    currentStep.value = 1
  }

  /**
   * Navega al siguiente paso del formulario
   */
  function nextStep() {
    if (currentStep.value < totalSteps) {
      currentStep.value++
    }
  }

  /**
   * Navega al paso anterior del formulario
   */
  function prevStep() {
    if (currentStep.value > 1) {
      currentStep.value--
    }
  }

  /**
   * Establece la consulta de búsqueda
   * @param {string} query 
   */
  function setSearchQuery(query) {
    searchQuery.value = query
  }

  /**
   * Calcula los días restantes hasta el cumpleaños de un contacto
   * @param {Object} contact 
   * @returns {number}
   */
  function getDaysUntil(contact) {
    const today = new Date()
    return contactService.getDaysUntilBirthday(
      contact.birthMonth,
      contact.birthDay,
      today.getMonth() + 1,
      today.getDate()
    )
  }

  /**
   * Calcula la edad de un contacto
   * @param {Object} contact 
   * @returns {number}
   */
  function getAge(contact) {
    return contactService.calculateAge(
      contact.birthYear,
      contact.birthMonth,
      contact.birthDay
    )
  }

  return {
    // State
    contacts,
    isLoading,
    error,
    searchQuery,
    registerForm,
    currentStep,
    totalSteps,
    
    // Getters
    sortedContacts,
    filteredContacts,
    nextBirthday,
    totalContacts,
    isEditing,
    
    // Actions
    loadContacts,
    saveContact,
    deleteContact,
    editContact,
    resetForm,
    nextStep,
    prevStep,
    setSearchQuery,
    getDaysUntil,
    getAge
  }
})
