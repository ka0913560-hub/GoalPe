/**
 * SAFE VOICE UTILITIES
 * 
 * This module provides runtime-safe wrappers for Web Speech API.
 * All functions include feature detection and graceful degradation.
 * No exceptions are thrown - functions return safely or log warnings.
 * 
 * SAFETY FEATURES:
 * - Feature detection before API access
 * - Try-catch around all API calls
 * - Graceful no-ops when APIs unavailable
 * - Console warnings instead of errors
 * - No module import failures
 */

/**
 * Check if speech synthesis is supported
 * SAFETY: Returns boolean, never throws
 */
export function isSpeechSupported() {
  try {
    return typeof window !== 'undefined' && 
           'speechSynthesis' in window && 
           'SpeechSynthesisUtterance' in window
  } catch (e) {
    console.warn('Error checking speech support:', e)
    return false
  }
}

/**
 * Safe speech synthesis function
 * SAFETY: Feature-detected, wrapped in try-catch, never throws
 * 
 * @param {string} text - Text to speak
 * @param {string} lang - Language code (default: 'hi-IN' for Hindi)
 * @param {Object} options - Additional options for speech synthesis
 */
export function speak(text, lang = 'hi-IN', options = {}) {
  // SAFETY: Check feature availability first
  if (!isSpeechSupported()) {
    console.warn('Speech Synthesis not supported in this browser')
    return
  }

  try {
    // Cancel any ongoing speech
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel()
    }

    // Create speech utterance
    const utterance = new SpeechSynthesisUtterance(text)
    
    // Set language
    utterance.lang = lang
    
    // Apply options with defaults
    utterance.rate = options.rate || 1
    utterance.pitch = options.pitch || 1
    utterance.volume = options.volume || 1
    
    // Event handlers with error guards
    utterance.onstart = () => {
      console.log('Speech started:', text)
    }
    
    utterance.onend = () => {
      console.log('Speech ended')
    }
    
    utterance.onerror = (event) => {
      console.warn('Speech error (non-critical):', event.error)
    }

    // Try to use Hindi voice if available
    try {
      const voices = window.speechSynthesis.getVoices()
      const hindiVoice = voices.find(voice => 
        voice.lang.includes('hi') || voice.name.toLowerCase().includes('hindi')
      )
      
      if (hindiVoice) {
        utterance.voice = hindiVoice
      }
    } catch (voiceError) {
      console.warn('Could not select Hindi voice, using default:', voiceError)
    }

    // Speak the text
    window.speechSynthesis.speak(utterance)
    
  } catch (error) {
    console.warn('Error in speech synthesis (non-critical):', error)
  }
}

/**
 * Stop any currently playing speech
 * SAFETY: Wrapped in try-catch, checks API availability
 */
export function stopSpeech() {
  try {
    if (isSpeechSupported() && window.speechSynthesis) {
      window.speechSynthesis.cancel()
    }
  } catch (error) {
    console.warn('Error stopping speech (non-critical):', error)
  }
}

/**
 * Check if speech recognition is supported
 * SAFETY: Returns boolean, never throws
 */
export function isSpeechRecognitionSupported() {
  try {
    return typeof window !== 'undefined' && 
           !!(window.SpeechRecognition || window.webkitSpeechRecognition)
  } catch (e) {
    console.warn('Error checking recognition support:', e)
    return false
  }
}

/**
 * Create a safe voice recognition controller
 * SAFETY: Returns no-op object if API unavailable, all methods wrapped in try-catch
 * 
 * @param {Function} onCommand - Callback when command is recognized
 * @returns {Object} Controller with { start, stop, isListening } methods
 */
export function createVoiceController(onCommand) {
  // SAFETY: Return no-op controller if API not supported
  if (!isSpeechRecognitionSupported()) {
    console.warn('Speech Recognition not supported - returning no-op controller')
    return {
      start: () => {
        console.warn('Speech Recognition not available')
        return false
      },
      stop: () => {},
      isListening: () => false
    }
  }

  let recognition = null
  let isListening = false

  /**
   * Initialize speech recognition
   * SAFETY: Wrapped in try-catch, returns null on failure
   */
  function initRecognition() {
    try {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
      
      if (!SpeechRecognition) {
        console.warn('SpeechRecognition constructor not available')
        return null
      }

      const recog = new SpeechRecognition()
      recog.continuous = true
      recog.interimResults = false
      recog.lang = 'en-IN' // Indian English for better rupee recognition
      
      return recog
    } catch (error) {
      console.warn('Error initializing speech recognition:', error)
      return null
    }
  }

  /**
   * Parse voice command into action object
   * SAFETY: Always returns valid object or null, never throws
   */
  function parseCommand(text) {
    try {
      const command = text.toLowerCase()
      
      // Save money commands
      if (command.includes('save') && (command.includes('twenty') || command.includes('20'))) {
        return { action: 'save', amount: 20 }
      }
      
      if (command.includes('save') && (command.includes('rupees') || command.includes('rupee'))) {
        const match = command.match(/(\d+)\s*(rupees?|rs)/i)
        if (match) {
          return { action: 'save', amount: parseInt(match[1]) }
        }
      }
      
      // Navigation commands
      if (command.includes('create') && command.includes('goal')) {
        return { action: 'navigate', page: 'create-goal' }
      }
      
      if (command.includes('show') && command.includes('group')) {
        return { action: 'navigate', page: 'groups' }
      }
      
      if (command.includes('go') && command.includes('home')) {
        return { action: 'navigate', page: 'home' }
      }
      
      if (command.includes('home')) {
        return { action: 'navigate', page: 'home' }
      }
      
      // Balance check
      if (command.includes('balance') || command.includes('show balance')) {
        return { action: 'showBalance' }
      }
      
      // Goals list
      if (command.includes('show goals') || command.includes('my goals')) {
        return { action: 'showGoals' }
      }
      
      return null
    } catch (error) {
      console.warn('Error parsing command:', error)
      return null
    }
  }

  /**
   * Start listening for voice commands
   * SAFETY: All operations wrapped in try-catch, safe to call multiple times
   */
  function start() {
    try {
      if (!recognition) {
        recognition = initRecognition()
      }
      
      if (!recognition) {
        console.warn('Cannot start listening: Recognition not initialized')
        return false
      }

      recognition.onresult = (event) => {
        try {
          const last = event.results.length - 1
          const command = event.results[last][0].transcript.toLowerCase().trim()
          
          console.log('Voice command detected:', command)
          
          const parsedCommand = parseCommand(command)
          if (parsedCommand && onCommand) {
            onCommand(parsedCommand)
          }
        } catch (error) {
          console.warn('Error processing voice result:', error)
        }
      }

      recognition.onerror = (event) => {
        console.warn('Speech recognition error:', event.error)
        if (event.error === 'not-allowed') {
          console.warn('Microphone access denied by user')
        }
      }

      recognition.onend = () => {
        // Auto-restart if still supposed to be listening
        if (isListening) {
          try {
            recognition.start()
          } catch (e) {
            console.warn('Could not restart recognition:', e)
            isListening = false
          }
        }
      }

      recognition.start()
      isListening = true
      return true
      
    } catch (error) {
      console.warn('Error starting voice recognition:', error)
      isListening = false
      return false
    }
  }

  /**
   * Stop listening for voice commands
   * SAFETY: Safe to call even if not listening
   */
  function stop() {
    try {
      if (recognition && isListening) {
        isListening = false
        recognition.stop()
      }
    } catch (error) {
      console.warn('Error stopping recognition:', error)
      isListening = false
    }
  }

  /**
   * Check if currently listening
   * SAFETY: Always returns boolean
   */
  function getIsListening() {
    return isListening
  }

  return {
    start,
    stop,
    isListening: getIsListening
  }
}

/**
 * Convenience exports matching old API
 * SAFETY: These maintain backward compatibility while using safe implementations
 */
let globalController = null

export function startListening(onCommand) {
  try {
    if (!globalController) {
      globalController = createVoiceController(onCommand)
    }
    return globalController.start()
  } catch (error) {
    console.warn('Error in startListening:', error)
    return false
  }
}

export function stopListening() {
  try {
    if (globalController) {
      globalController.stop()
    }
  } catch (error) {
    console.warn('Error in stopListening:', error)
  }
}

export function isCurrentlyListening() {
  try {
    return globalController ? globalController.isListening() : false
  } catch (error) {
    console.warn('Error checking listening state:', error)
    return false
  }
}
