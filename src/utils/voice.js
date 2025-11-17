/**
 * Voice utility module for Web Speech API integration
 * Provides text-to-speech functionality with browser support detection
 */

/**
 * Speaks the given text using Web Speech API
 * @param {string} text - Text to speak
 * @param {string} lang - Language code (default: 'hi-IN' for Hindi)
 * @param {Object} options - Additional options for speech synthesis
 */
export function speak(text, lang = 'hi-IN', options = {}) {
  // Check if browser supports speech synthesis
  if (!('speechSynthesis' in window)) {
    console.warn('Speech Synthesis not supported in this browser')
    return
  }

  try {
    // Cancel any ongoing speech
    speechSynthesis.cancel()

    // Create speech utterance
    const utterance = new SpeechSynthesisUtterance(text)
    
    // Set language
    utterance.lang = lang
    
    // Apply options with defaults
    utterance.rate = options.rate || 1
    utterance.pitch = options.pitch || 1
    utterance.volume = options.volume || 1
    
    // Event handlers
    utterance.onstart = () => {
      console.log('Speech started:', text)
    }
    
    utterance.onend = () => {
      console.log('Speech ended')
    }
    
    utterance.onerror = (event) => {
      console.error('Speech error:', event.error)
    }

    // Try to use Hindi voice if available
    const voices = speechSynthesis.getVoices()
    const hindiVoice = voices.find(voice => 
      voice.lang.includes('hi') || voice.name.toLowerCase().includes('hindi')
    )
    
    if (hindiVoice) {
      utterance.voice = hindiVoice
    }

    // Speak the text
    speechSynthesis.speak(utterance)
    
  } catch (error) {
    console.error('Error in speech synthesis:', error)
  }
}

/**
 * Checks if speech synthesis is supported and available
 * @returns {boolean} True if speech synthesis is supported
 */
export function isSpeechSupported() {
  return 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window
}

/**
 * Gets available voices, with a fallback for when voices load asynchronously
 * @returns {Promise<SpeechSynthesisVoice[]>} Promise resolving to available voices
 */
export function getAvailableVoices() {
  return new Promise((resolve) => {
    if (!isSpeechSupported()) {
      resolve([])
      return
    }

    let voices = speechSynthesis.getVoices()
    
    if (voices.length > 0) {
      resolve(voices)
    } else {
      // Voices might load asynchronously
      const handleVoicesChanged = () => {
        voices = speechSynthesis.getVoices()
        if (voices.length > 0) {
          speechSynthesis.removeEventListener('voiceschanged', handleVoicesChanged)
          resolve(voices)
        }
      }
      
      speechSynthesis.addEventListener('voiceschanged', handleVoicesChanged)
      
      // Fallback timeout
      setTimeout(() => {
        speechSynthesis.removeEventListener('voiceschanged', handleVoicesChanged)
        resolve(speechSynthesis.getVoices())
      }, 3000)
    }
  })
}

/**
 * Stops any currently playing speech
 */
export function stopSpeech() {
  if ('speechSynthesis' in window) {
    speechSynthesis.cancel()
  }
}

/**
 * Utility function to speak common app messages in Hindi
 */
export const voiceMessages = {
  goalCreated: (goalName, amount) => `Naya goal bana diya gaya: ${goalName}, target ${amount} rupaye`,
  moneySaved: (amount, goalName) => `${amount} rupaye save kiye gaye ${goalName} mein`,
  payoutTriggered: (goalName) => `Payout triggered for ${goalName}`,
  goalCompleted: (goalName) => `Badhai ho! Aapka ${goalName} goal pura ho gaya`,
  insufficientBalance: () => 'Insufficient balance',
  groupJoined: (groupName) => `Aapne ${groupName} group join kiya`,
  groupContribution: (amount, groupName) => `${amount} rupaye contribute kiye ${groupName} mein`
}

/**
 * Convenience function to speak predefined messages
 * @param {string} messageType - Type of message from voiceMessages
 * @param {...any} params - Parameters for the message
 */
export function speakMessage(messageType, ...params) {
  if (voiceMessages[messageType]) {
    const message = voiceMessages[messageType](...params)
    speak(message)
  }
}