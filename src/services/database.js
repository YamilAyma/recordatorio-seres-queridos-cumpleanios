/**
 * Servicio de Base de Datos con Dexie.js (IndexedDB)
 * Gestiona la persistencia de contactos de cumpleaños (RNF01)
 */
import Dexie from 'dexie'

// Crear instancia de la base de datos
export const db = new Dexie('SeresQueridosDB')

// Definir esquema
db.version(1).stores({
  // id auto-increment, índices por name y fecha para búsquedas rápidas
  contacts: '++id, name, birthMonth, birthDay, createdAt'
})

/**
 * @typedef {Object} Contact
 * @property {number} [id] - ID auto-generado
 * @property {string} name - Nombre completo
 * @property {number} birthDay - Día de nacimiento (1-31)
 * @property {number} birthMonth - Mes de nacimiento (1-12)
 * @property {number} birthYear - Año de nacimiento
 * @property {string} [notes] - Notas adicionales
 * @property {Date} createdAt - Fecha de creación
 * @property {Date} [updatedAt] - Fecha de última actualización
 */

/**
 * Servicio para operaciones CRUD de contactos
 */
export const contactService = {
  /**
   * Obtiene todos los contactos
   * @returns {Promise<Contact[]>}
   */
  async getAll() {
    return await db.contacts.toArray()
  },

  /**
   * Obtiene un contacto por ID
   * @param {number} id 
   * @returns {Promise<Contact|undefined>}
   */
  async getById(id) {
    return await db.contacts.get(id)
  },

  /**
   * Crea un nuevo contacto
   * @param {Omit<Contact, 'id' | 'createdAt'>} contactData 
   * @returns {Promise<number>} - ID del nuevo contacto
   */
  async create(contactData) {
    return await db.contacts.add({
      ...contactData,
      createdAt: new Date(),
      updatedAt: new Date()
    })
  },

  /**
   * Actualiza un contacto existente
   * @param {number} id 
   * @param {Partial<Contact>} updates 
   * @returns {Promise<number>}
   */
  async update(id, updates) {
    return await db.contacts.update(id, {
      ...updates,
      updatedAt: new Date()
    })
  },

  /**
   * Elimina un contacto
   * @param {number} id 
   * @returns {Promise<void>}
   */
  async delete(id) {
    return await db.contacts.delete(id)
  },

  /**
   * Busca contactos por nombre
   * @param {string} query 
   * @returns {Promise<Contact[]>}
   */
  async searchByName(query) {
    const lowerQuery = query.toLowerCase()
    return await db.contacts
      .filter(contact => contact.name.toLowerCase().includes(lowerQuery))
      .toArray()
  },

  /**
   * Obtiene contactos ordenados por proximidad de cumpleaños
   * @returns {Promise<Contact[]>}
   */
  async getAllSortedByUpcoming() {
    const contacts = await this.getAll()
    return this.sortByUpcomingBirthday(contacts)
  },

  /**
   * Ordena contactos por proximidad de cumpleaños
   * @param {Contact[]} contacts 
   * @returns {Contact[]}
   */
  sortByUpcomingBirthday(contacts) {
    const today = new Date()
    const currentMonth = today.getMonth() + 1
    const currentDay = today.getDate()

    return contacts.sort((a, b) => {
      const daysUntilA = this.getDaysUntilBirthday(a.birthMonth, a.birthDay, currentMonth, currentDay)
      const daysUntilB = this.getDaysUntilBirthday(b.birthMonth, b.birthDay, currentMonth, currentDay)
      return daysUntilA - daysUntilB
    })
  },

  /**
   * Calcula días hasta el próximo cumpleaños
   * @param {number} birthMonth 
   * @param {number} birthDay 
   * @param {number} currentMonth 
   * @param {number} currentDay 
   * @returns {number}
   */
  getDaysUntilBirthday(birthMonth, birthDay, currentMonth, currentDay) {
    const today = new Date()
    const currentYear = today.getFullYear()
    
    // Crear fecha del cumpleaños este año
    let birthdayThisYear = new Date(currentYear, birthMonth - 1, birthDay)
    
    // Si ya pasó, usar el próximo año
    if (birthdayThisYear < today) {
      birthdayThisYear = new Date(currentYear + 1, birthMonth - 1, birthDay)
    }
    
    // Calcular diferencia en días
    const diffTime = birthdayThisYear.getTime() - today.getTime()
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24))
  },

  /**
   * Calcula la edad actual de una persona
   * @param {number} birthYear 
   * @param {number} birthMonth 
   * @param {number} birthDay 
   * @returns {number}
   */
  calculateAge(birthYear, birthMonth, birthDay) {
    const today = new Date()
    let age = today.getFullYear() - birthYear
    
    const currentMonth = today.getMonth() + 1
    const currentDay = today.getDate()
    
    // Si aún no ha llegado su cumpleaños este año, restar 1
    if (currentMonth < birthMonth || (currentMonth === birthMonth && currentDay < birthDay)) {
      age--
    }
    
    return age
  }
}

export default db
