/**
 * Composable para internacionalización (i18n)
 * Permite acceder a los textos de la aplicación sin hardcodear strings (RNF03)
 */
import { ref } from 'vue'
import messages from '@/i18n/es.json'

// Idioma actual (preparado para futuro soporte multi-idioma)
const currentLocale = ref('es')

/**
 * Hook para acceder a las traducciones
 */
export function useTranslation() {
  /**
   * Obtiene un texto traducido por su clave (notación de puntos)
   * @param {string} key - Clave del mensaje, ej: 'dashboard.nextBirthday'
   * @param {Object} params - Parámetros para interpolar, ej: { days: 5 }
   * @returns {string} - Texto traducido con parámetros interpolados
   * 
   * @example
   * t('dashboard.daysRemaining', { days: 5 }) // "5 días restantes"
   */
  function t(key, params = {}) {
    // Navegar por el objeto usando la clave con puntos
    const keys = key.split('.')
    let value = messages
    
    for (const k of keys) {
      if (value && typeof value === 'object' && k in value) {
        value = value[k]
      } else {
        console.warn(`[i18n] Missing translation key: ${key}`)
        return key
      }
    }
    
    // Si el valor no es string, retornarlo tal cual (para arrays u objetos)
    if (typeof value !== 'string') {
      return value
    }
    
    // Interpolar parámetros {param}
    return value.replace(/\{(\w+)\}/g, (_, paramKey) => {
      if (paramKey in params) {
        return String(params[paramKey])
      }
      console.warn(`[i18n] Missing param "${paramKey}" for key: ${key}`)
      return `{${paramKey}}`
    })
  }

  /**
   * Verifica si existe una clave de traducción
   * @param {string} key - Clave a verificar
   * @returns {boolean}
   */
  function hasKey(key) {
    const keys = key.split('.')
    let value = messages
    
    for (const k of keys) {
      if (value && typeof value === 'object' && k in value) {
        value = value[k]
      } else {
        return false
      }
    }
    return true
  }

  /**
   * Obtiene el array de meses traducidos
   * @returns {string[]}
   */
  function getMonths() {
    return messages.register.stepBirthday.months
  }

  return {
    t,
    hasKey,
    getMonths,
    locale: currentLocale
  }
}
