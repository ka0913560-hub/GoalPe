/**
 * LAZY CHART LOADER - Robust version with retry support
 * 
 * This module provides safe, lazy-loaded access to Chart.js.
 * Uses dynamic import to avoid breaking the app if Chart.js is missing.
 * 
 * SAFETY FEATURES:
 * - Dynamic import (only loads when needed)
 * - Try-catch around import
 * - Returns stub object if import fails
 * - No exceptions thrown to calling code
 * - Caches successful imports
 * - Provides errorMessage for debugging
 */

let chartCache = null
let lastError = null

/**
 * Lazy load Chart.js with safe fallback
 * SAFETY: Returns stub object if import fails, never throws
 * 
 * @returns {Promise<Object>} Chart.js exports or safe stub with errorMessage
 */
export async function loadChart() {
  // Return cached result if available
  if (chartCache) {
    return chartCache
  }

  try {
    console.log('Attempting to load Chart.js...')
    
    // Try primary dynamic import with auto registration
    const chartModule = await import('chart.js/auto')
    
    console.log('Chart.js loaded successfully', chartModule)
    
    // Extract Chart constructor - try multiple paths
    const ChartConstructor = chartModule.Chart || chartModule.default || (typeof window !== 'undefined' ? window.Chart : null)
    
    if (!ChartConstructor) {
      throw new Error('Chart constructor not found in imported module')
    }
    
    // Cache the successful import
    chartCache = {
      Chart: ChartConstructor,
      isStub: false,
      errorMessage: null
    }
    
    return chartCache
    
  } catch (primaryError) {
    console.warn('Primary Chart.js import failed:', primaryError.message)
    
    // Try fallback: react-chartjs-2 (if installed)
    try {
      console.log('Attempting fallback: react-chartjs-2...')
      const reactChartModule = await import('react-chartjs-2')
      
      if (reactChartModule.Chart) {
        console.log('react-chartjs-2 loaded successfully')
        chartCache = {
          Chart: reactChartModule.Chart,
          isStub: false,
          errorMessage: null
        }
        return chartCache
      }
    } catch (fallbackError) {
      console.warn('Fallback react-chartjs-2 import also failed:', fallbackError.message)
    }
    
    // Both imports failed - create stub with error message
    const errorMessage = `Chart library unavailable. Install: npm i chart.js react-chartjs-2. Error: ${primaryError.message}`
    lastError = errorMessage
    console.error(errorMessage)
    
    // Return stub so chart components don't crash
    return createChartStub(errorMessage)
  }
}

/**
 * Create a stub Chart object that won't crash consuming components
 * SAFETY: Provides minimal API surface to prevent errors
 * @param {string} errorMessage - Error message to include
 */
function createChartStub(errorMessage = 'Chart library unavailable') {
  console.warn('Using Chart stub - charts will not render')
  
  return {
    Chart: class ChartStub {
      constructor(ctx, config) {
        console.warn('Chart stub constructor called - no chart will render')
        this.config = config
        this.ctx = ctx
      }
      
      destroy() {
        // No-op
      }
      
      update() {
        // No-op
      }
      
      render() {
        // No-op
      }
    },
    isStub: true,
    errorMessage
  }
}

/**
 * Check if Chart.js is available without loading it
 * SAFETY: Returns boolean, never throws
 */
export function isChartAvailable() {
  return chartCache !== null && !chartCache.isStub
}

/**
 * Reset cache (useful for testing and retry)
 * SAFETY: Safe to call anytime
 */
export function resetChartCache() {
  chartCache = null
  lastError = null
  console.log('Chart cache reset - will retry import on next loadChart() call')
}
