import React, { useState, useEffect } from 'react'
import Home from './pages/Home'
import CreateGoal from './pages/CreateGoal'
import Groups from './pages/Groups'
import Payments from './pages/Payments'
import Welcome from './pages/onboarding/Welcome'
import SmartSavings from './pages/onboarding/SmartSavings'
import CommunityGroups from './pages/onboarding/CommunityGroups'
import Logo from './components/Logo'
import PageErrorBoundary from './components/PageErrorBoundary'
// SAFETY: Import safe voice wrappers instead of direct API access
import { speak } from './utils/voiceSafe'
import { 
  startListening, 
  stopListening, 
  isSpeechRecognitionSupported,
  isCurrentlyListening 
} from './utils/voiceSafe'
// SAFETY: Import centralized theme controller
import { getTheme, setTheme, toggleTheme, isDarkMode, onChange as onThemeChange } from './utils/theme'

/**
 * Main App component with state-based router and global state management
 * Handles navigation, voice toggle, balance, and goals data
 */
function App() {
  // Check if onboarding completed
  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState(() => {
    return localStorage.getItem('goalpe_onboarding_completed') === 'true'
  })
  const [onboardingStep, setOnboardingStep] = useState(0)
  
  // Simple state-based router
  const [currentPage, setCurrentPage] = useState('home')
  
  // Theme state managed by centralized theme controller
  const [darkModeActive, setDarkModeActive] = useState(isDarkMode())
  
  const [highContrastMode, setHighContrastMode] = useState(() => {
    try {
      return localStorage.getItem('goalpe_high_contrast') === 'true'
    } catch {
      return false
    }
  })
  
  // Global app state
  const [voiceOn, setVoiceOn] = useState(true)
  const [voiceCommandsOn, setVoiceCommandsOn] = useState(false)
  const [balance, setBalance] = useState(1250)
  const [goals, setGoals] = useState([
    { id: 1, name: 'Emergency Fund', target: 400, saved: 120 },
    { id: 2, name: 'Festival Fund', target: 1000, saved: 60 }
  ])

  // Subscribe to theme changes from centralized controller
  useEffect(() => {
    const unsubscribe = onThemeChange((effectiveTheme) => {
      setDarkModeActive(effectiveTheme === 'dark')
    })
    return unsubscribe
  }, [])

  // Apply high contrast mode class
  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.classList.toggle('high-contrast', highContrastMode)
      try {
        localStorage.setItem('goalpe_high_contrast', highContrastMode)
      } catch {
        console.warn('Cannot save high contrast preference')
      }
    }
  }, [highContrastMode])

  // Voice commands handler
  useEffect(() => {
    if (voiceCommandsOn && isSpeechRecognitionSupported()) {
      startListening(handleVoiceCommand)
    } else {
      stopListening()
    }

    return () => {
      stopListening()
    }
  }, [voiceCommandsOn])

  const handleVoiceCommand = (command) => {
    console.log('Executing command:', command)
    
    if (command.action === 'save' && goals.length > 0) {
      saveToGoal(goals[0].id, command.amount || 20)
    } else if (command.action === 'navigate') {
      navigateTo(command.page)
    } else if (command.action === 'showBalance' && voiceOn) {
      speak(`Your current balance is ${balance} rupees`)
    } else if (command.action === 'showGoals' && voiceOn) {
      speak(`You have ${goals.length} savings goals`)
    }
  }

  const completeOnboarding = () => {
    setHasCompletedOnboarding(true)
    localStorage.setItem('goalpe_onboarding_completed', 'true')
  }

  // Navigation function
  const navigateTo = (page) => {
    setCurrentPage(page)
  }

  // Add new goal and speak confirmation
  const addGoal = (goalData) => {
    const newGoal = {
      id: Date.now(), // Simple ID generation
      ...goalData,
      saved: 0
    }
    setGoals(prev => [...prev, newGoal])
    
    if (voiceOn) {
      speak(`Naya goal bana diya gaya: ${goalData.name}, target ${goalData.target} rupaye`)
    }
    
    navigateTo('home')
  }

  // Save money to a specific goal
  const saveToGoal = (goalId, amount = 20) => {
    if (balance < amount) {
      if (voiceOn) {
        speak('Insufficient balance')
      }
      return
    }

    setBalance(prev => prev - amount)
    setGoals(prev => prev.map(goal => 
      goal.id === goalId 
        ? { ...goal, saved: goal.saved + amount }
        : goal
    ))

    if (voiceOn) {
      const goal = goals.find(g => g.id === goalId)
      speak(`${amount} rupaye save kiye gaye ${goal?.name} mein`)
    }
  }

  // Payout from a goal (reset saved to 0)
  const payoutGoal = (goalId) => {
    const goal = goals.find(g => g.id === goalId)
    if (goal) {
      setGoals(prev => prev.map(g => 
        g.id === goalId ? { ...g, saved: 0 } : g
      ))
      
      if (voiceOn) {
        speak(`Payout triggered for ${goal.name}`)
      }
    }
  }

  // Quick save to first goal
  const quickSave = () => {
    if (goals.length > 0) {
      saveToGoal(goals[0].id)
    }
  }

  // Render current page
  const renderPage = () => {
    // Show onboarding if not completed
    if (!hasCompletedOnboarding) {
      switch (onboardingStep) {
        case 0:
          return (
            <PageErrorBoundary onReset={() => setOnboardingStep(0)}>
              <Welcome onNext={() => setOnboardingStep(1)} />
            </PageErrorBoundary>
          )
        case 1:
          return (
            <PageErrorBoundary onReset={() => setOnboardingStep(1)}>
              <SmartSavings onNext={() => setOnboardingStep(2)} onBack={() => setOnboardingStep(0)} />
            </PageErrorBoundary>
          )
        case 2:
          return (
            <PageErrorBoundary onReset={() => setOnboardingStep(2)}>
              <CommunityGroups onFinish={completeOnboarding} onBack={() => setOnboardingStep(1)} />
            </PageErrorBoundary>
          )
        default:
          return (
            <PageErrorBoundary onReset={() => setOnboardingStep(0)}>
              <Welcome onNext={() => setOnboardingStep(1)} />
            </PageErrorBoundary>
          )
      }
    }
    
    // Normal app pages
    switch (currentPage) {
      case 'create-goal':
        return (
          <PageErrorBoundary onReset={() => navigateTo('home')}>
            <CreateGoal onCreateGoal={addGoal} onNavigate={navigateTo} />
          </PageErrorBoundary>
        )
      case 'groups':
        return (
          <PageErrorBoundary onReset={() => navigateTo('home')}>
            <Groups onNavigate={navigateTo} voiceOn={voiceOn} />
          </PageErrorBoundary>
        )
      case 'payments':
        return (
          <PageErrorBoundary onReset={() => navigateTo('home')}>
            <Payments balance={balance} onNavigate={navigateTo} />
          </PageErrorBoundary>
        )
      default:
        return (
          <PageErrorBoundary onReset={() => navigateTo('home')}>
            <Home 
              balance={balance}
              goals={goals}
              onSaveToGoal={saveToGoal}
              onPayoutGoal={payoutGoal}
              onNavigate={navigateTo}
              voiceOn={voiceOn}
            />
          </PageErrorBoundary>
        )
    }
  }

  // Don't render header/footer during onboarding
  if (!hasCompletedOnboarding) {
    return (
      <div className="app onboarding-mode">
        <main className="main onboarding-main">
          {renderPage()}
        </main>
      </div>
    )
  }

  return (
    <div className="app">
      {/* Header with navigation and quick controls */}
      <header className="header">
        <div className="container">
          <div className="logo-container">
            <Logo size={40} />
            <h1 className="logo">GoalPe</h1>
          </div>
          
          <nav className="nav" role="navigation">
            <button 
              className={`nav-btn ${currentPage === 'home' ? 'active' : ''}`}
              onClick={() => navigateTo('home')}
              aria-label="Go to Home page"
            >
              Home
            </button>
            <button 
              className={`nav-btn ${currentPage === 'create-goal' ? 'active' : ''}`}
              onClick={() => navigateTo('create-goal')}
              aria-label="Create new goal"
            >
              Create Goal
            </button>
            <button 
              className={`nav-btn ${currentPage === 'groups' ? 'active' : ''}`}
              onClick={() => navigateTo('groups')}
              aria-label="View groups"
            >
              Groups
            </button>
            <button 
              className={`nav-btn ${currentPage === 'payments' ? 'active' : ''}`}
              onClick={() => navigateTo('payments')}
              aria-label="View payments and UPI"
            >
              Payments
            </button>
          </nav>

          <div className="header-controls">
            <button 
              className="quick-save-btn"
              onClick={quickSave}
              disabled={goals.length === 0 || balance < 20}
              aria-label="Quick save ₹20 to first goal"
            >
              Quick Save ₹20
            </button>
            
            <button 
              className={`voice-toggle ${voiceOn ? 'on' : 'off'}`}
              onClick={() => setVoiceOn(!voiceOn)}
              aria-label={voiceOn ? 'Turn voice off' : 'Turn voice on'}
              title="Voice Feedback"
            >
              🔊 {voiceOn ? 'ON' : 'OFF'}
            </button>

            {isSpeechRecognitionSupported() && (
              <button 
                className={`voice-command-toggle ${voiceCommandsOn ? 'listening' : ''}`}
                onClick={() => setVoiceCommandsOn(!voiceCommandsOn)}
                aria-label={voiceCommandsOn ? 'Stop voice commands' : 'Start voice commands'}
                title="Voice Commands (Beta)"
              >
                🎤
              </button>
            )}

            <button 
              className="theme-toggle"
              onClick={toggleTheme}
              aria-label="Toggle dark mode"
              aria-pressed={darkModeActive}
              title="Dark Mode"
            >
              {darkModeActive ? '☀️' : '🌙'}
            </button>

            <button 
              className="contrast-toggle"
              onClick={() => setHighContrastMode(!highContrastMode)}
              aria-label="Toggle high contrast mode"
              title="High Contrast"
            >
              ⚡
            </button>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="main">
        <div className="container">
          {renderPage()}
        </div>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>&copy; 2025 GoalPe — Hackathon Demo</p>
        </div>
      </footer>
    </div>
  )
}

export default App