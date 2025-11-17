/**
 * THEME CONTROLLER - Single source of truth for dark mode
 * 
 * Provides centralized theme management with:
 * - OS preference detection ('prefers-color-scheme')
 * - Manual theme selection ('light' | 'dark' | 'system')
 * - localStorage persistence
 * - onChange callbacks for reactive updates
 * - Safe browser API access with guards
 * 
 * SAFETY FEATURES:
 * - Guards for document/window availability (SSR-safe)
 * - Try-catch around localStorage access
 * - Fallback to system preference if localStorage unavailable
 * - No exceptions thrown to calling code
 */

const STORAGE_KEY = 'goalpe_theme_preference'
const STORAGE_KEY_DARK_MODE = 'goalpe_dark_mode' // Legacy compatibility

let changeListeners = []
let currentTheme = 'system'
let mediaQuery = null

/**
 * Initialize theme controller
 * SAFETY: Guards against missing document/window
 */
function init() {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    console.warn('Theme controller: document/window not available')
    return
  }

  try {
    // Set up media query listener for system preference changes
    if (window.matchMedia) {
      mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
      
      // Listen for system theme changes
      const handleSystemChange = () => {
        if (currentTheme === 'system') {
          applyTheme(getEffectiveTheme())
        }
      }
      
      if (mediaQuery.addEventListener) {
        mediaQuery.addEventListener('change', handleSystemChange)
      } else if (mediaQuery.addListener) {
        // Fallback for older browsers
        mediaQuery.addListener(handleSystemChange)
      }
    }

    // Load saved preference or migrate from legacy
    const saved = loadPreference()
    currentTheme = saved || 'system'
    
    // Apply initial theme
    applyTheme(getEffectiveTheme())
    
  } catch (error) {
    console.warn('Theme controller init error:', error)
  }
}

/**
 * Load theme preference from localStorage
 * SAFETY: Try-catch around localStorage access, returns null if unavailable
 * @returns {string|null} 'light' | 'dark' | 'system' | null
 */
function loadPreference() {
  try {
    // Try new storage key first
    const newPref = localStorage.getItem(STORAGE_KEY)
    if (newPref) {
      return newPref
    }

    // Migrate from legacy dark mode boolean
    const legacyDarkMode = localStorage.getItem(STORAGE_KEY_DARK_MODE)
    if (legacyDarkMode !== null) {
      const migratedTheme = legacyDarkMode === 'true' ? 'dark' : 'light'
      // Save to new format
      localStorage.setItem(STORAGE_KEY, migratedTheme)
      return migratedTheme
    }

    return null
  } catch (error) {
    console.warn('Cannot access localStorage for theme:', error)
    return null
  }
}

/**
 * Save theme preference to localStorage
 * SAFETY: Try-catch around localStorage access
 * @param {string} theme - 'light' | 'dark' | 'system'
 */
function savePreference(theme) {
  try {
    localStorage.setItem(STORAGE_KEY, theme)
    
    // Also update legacy key for backward compatibility
    if (theme === 'dark') {
      localStorage.setItem(STORAGE_KEY_DARK_MODE, 'true')
    } else if (theme === 'light') {
      localStorage.setItem(STORAGE_KEY_DARK_MODE, 'false')
    }
  } catch (error) {
    console.warn('Cannot save theme preference to localStorage:', error)
  }
}

/**
 * Get system color scheme preference
 * SAFETY: Returns 'light' if media query unavailable
 * @returns {string} 'light' | 'dark'
 */
function getSystemPreference() {
  try {
    if (typeof window === 'undefined') {
      return 'light'
    }
    
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark'
    }
    
    return 'light'
  } catch (error) {
    console.warn('Error detecting system preference:', error)
    return 'light'
  }
}

/**
 * Get effective theme (resolves 'system' to actual theme)
 * @returns {string} 'light' | 'dark'
 */
function getEffectiveTheme() {
  if (currentTheme === 'system') {
    return getSystemPreference()
  }
  return currentTheme
}

/**
 * Apply theme to DOM
 * SAFETY: Guards for document availability
 * @param {string} theme - 'light' | 'dark'
 */
function applyTheme(theme) {
  if (typeof document === 'undefined') {
    return
  }

  try {
    const isDark = theme === 'dark'
    
    // Toggle dark-mode class
    if (isDark) {
      document.documentElement.classList.add('dark-mode')
    } else {
      document.documentElement.classList.remove('dark-mode')
    }
    
    // Notify all listeners
    changeListeners.forEach(listener => {
      try {
        listener(theme, currentTheme)
      } catch (error) {
        console.warn('Theme change listener error:', error)
      }
    })
    
  } catch (error) {
    console.warn('Error applying theme:', error)
  }
}

/**
 * Get current theme preference
 * @returns {string} 'light' | 'dark' | 'system'
 */
export function getTheme() {
  return currentTheme
}

/**
 * Get effective theme (resolves 'system')
 * @returns {string} 'light' | 'dark'
 */
export function getEffectiveCurrentTheme() {
  return getEffectiveTheme()
}

/**
 * Set theme preference
 * @param {string} theme - 'light' | 'dark' | 'system'
 */
export function setTheme(theme) {
  if (!['light', 'dark', 'system'].includes(theme)) {
    console.warn(`Invalid theme: ${theme}. Must be 'light', 'dark', or 'system'`)
    return
  }

  currentTheme = theme
  savePreference(theme)
  applyTheme(getEffectiveTheme())
}

/**
 * Toggle between light and dark (preserves 'system' if active)
 */
export function toggleTheme() {
  const effective = getEffectiveTheme()
  const newTheme = effective === 'dark' ? 'light' : 'dark'
  setTheme(newTheme)
}

/**
 * Register a callback for theme changes
 * SAFETY: Callbacks wrapped in try-catch
 * @param {Function} callback - Called with (effectiveTheme, preferenceTheme)
 * @returns {Function} Unsubscribe function
 */
export function onChange(callback) {
  if (typeof callback !== 'function') {
    console.warn('onChange: callback must be a function')
    return () => {}
  }

  changeListeners.push(callback)
  
  // Call immediately with current theme
  try {
    callback(getEffectiveTheme(), currentTheme)
  } catch (error) {
    console.warn('onChange initial callback error:', error)
  }
  
  // Return unsubscribe function
  return () => {
    changeListeners = changeListeners.filter(l => l !== callback)
  }
}

/**
 * Check if dark mode is currently active
 * @returns {boolean}
 */
export function isDarkMode() {
  return getEffectiveTheme() === 'dark'
}

/**
 * Check if theme is set to system preference
 * @returns {boolean}
 */
export function isSystemTheme() {
  return currentTheme === 'system'
}

// Auto-initialize on module load (safe)
init()

// Export for testing/debugging
export const _internal = {
  init,
  getSystemPreference,
  applyTheme,
  reset: () => {
    currentTheme = 'system'
    changeListeners = []
  }
}
