/**
 * Voice Commands Module - Web Speech API for voice control
 * Supports commands like "Save twenty rupees", "Create a goal", etc.
 */

let recognition = null
let isListening = false

/**
 * Initialize speech recognition
 */
export function initVoiceRecognition() {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
  
  if (!SpeechRecognition) {
    console.warn('Speech Recognition not supported in this browser')
    return null
  }

  recognition = new SpeechRecognition()
  recognition.continuous = true
  recognition.interimResults = false
  recognition.lang = 'en-IN' // Indian English for better rupee recognition
  
  return recognition
}

/**
 * Check if speech recognition is supported
 */
export function isSpeechRecognitionSupported() {
  return !!(window.SpeechRecognition || window.webkitSpeechRecognition)
}

/**
 * Start listening for voice commands
 */
export function startListening(onCommand) {
  if (!recognition) {
    recognition = initVoiceRecognition()
  }
  
  if (!recognition) {
    console.error('Cannot start listening: Speech Recognition not available')
    return false
  }

  try {
    recognition.onresult = (event) => {
      const last = event.results.length - 1
      const command = event.results[last][0].transcript.toLowerCase().trim()
      
      console.log('Voice command detected:', command)
      
      // Parse and execute command
      const parsedCommand = parseCommand(command)
      if (parsedCommand && onCommand) {
        onCommand(parsedCommand)
      }
    }

    recognition.onerror = (event) => {
      console.error('Speech recognition error:', event.error)
      if (event.error === 'not-allowed') {
        alert('Microphone access denied. Please enable microphone permissions.')
      }
    }

    recognition.onend = () => {
      // Auto-restart if still supposed to be listening
      if (isListening) {
        try {
          recognition.start()
        } catch (e) {
          console.warn('Could not restart recognition:', e)
        }
      }
    }

    recognition.start()
    isListening = true
    return true
  } catch (error) {
    console.error('Error starting voice recognition:', error)
    return false
  }
}

/**
 * Stop listening for voice commands
 */
export function stopListening() {
  if (recognition && isListening) {
    isListening = false
    try {
      recognition.stop()
    } catch (e) {
      console.warn('Error stopping recognition:', e)
    }
  }
}

/**
 * Parse voice command into action object
 */
function parseCommand(text) {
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
}

/**
 * Get supported commands list
 */
export function getSupportedCommands() {
  return [
    { command: 'Save twenty rupees', description: 'Save ₹20 to your first goal' },
    { command: 'Create a goal', description: 'Navigate to goal creation page' },
    { command: 'Show groups', description: 'Navigate to groups page' },
    { command: 'Go home', description: 'Navigate to home page' },
    { command: 'Show balance', description: 'Display your current balance' },
    { command: 'Show goals', description: 'Display your savings goals' }
  ]
}

/**
 * Check if currently listening
 */
export function isCurrentlyListening() {
  return isListening
}
