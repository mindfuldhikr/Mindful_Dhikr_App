import React, { useState } from 'react'
import DhikrSelector from './components/DhikrSelector'
import QuantitySelector from './components/QuantitySelector'
import BreathingCounter from './components/BreathingCounter'
import SessionHistory from './components/SessionHistory'

// App states for navigation flow
const APP_STATES = {
  DHIKR_SELECTION: 'dhikr_selection',
  QUANTITY_SELECTION: 'quantity_selection',
  BREATHING_SESSION: 'breathing_session',
  SESSION_HISTORY: 'session_history'
}

function App() {
  // Main app state management
  const [currentState, setCurrentState] = useState(APP_STATES.DHIKR_SELECTION)
  const [selectedDhikr, setSelectedDhikr] = useState(null)
  const [selectedQuantity, setSelectedQuantity] = useState(33)

  // Navigation handlers
  const handleDhikrSelected = (dhikr) => {
    setSelectedDhikr(dhikr)
    setCurrentState(APP_STATES.QUANTITY_SELECTION)
  }

  const handleQuantitySelected = (quantity) => {
    setSelectedQuantity(quantity)
    setCurrentState(APP_STATES.BREATHING_SESSION)
  }

  const handleSessionComplete = () => {
    // Reset to dhikr selection for a new session
    setCurrentState(APP_STATES.DHIKR_SELECTION)
    setSelectedDhikr(null)
    setSelectedQuantity(33)
  }

  const handleBackToDhikrSelection = () => {
    setCurrentState(APP_STATES.DHIKR_SELECTION)
    setSelectedDhikr(null)
  }

  const handleBackToQuantitySelection = () => {
    setCurrentState(APP_STATES.QUANTITY_SELECTION)
  }

  const handleShowHistory = () => {
    setCurrentState(APP_STATES.SESSION_HISTORY)
  }

  const handleBackFromHistory = () => {
    setCurrentState(APP_STATES.DHIKR_SELECTION)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-sage-50 to-primary-50 islamic-pattern">
      {/* App Header */}
      <header className="bg-white/90 backdrop-blur-sm border-b border-sage-200 sticky top-0 z-50">
        <div className="max-w-md mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold gradient-text text-center">
            Mindful Dhikr
          </h1>
          <p className="text-sage-600 text-sm text-center mt-1">
            Peaceful remembrance of Allah
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-md mx-auto px-4 py-6">
        {currentState === APP_STATES.DHIKR_SELECTION && (
          <DhikrSelector
            selectedDhikr={selectedDhikr}
            onDhikrSelected={handleDhikrSelected}
            onShowHistory={handleShowHistory}
          />
        )}

        {currentState === APP_STATES.QUANTITY_SELECTION && (
          <QuantitySelector
            selectedDhikr={selectedDhikr}
            selectedQuantity={selectedQuantity}
            onQuantitySelected={handleQuantitySelected}
            onBack={handleBackToDhikrSelection}
          />
        )}

        {currentState === APP_STATES.BREATHING_SESSION && (
          <BreathingCounter
            dhikr={selectedDhikr}
            targetCount={selectedQuantity}
            onSessionComplete={handleSessionComplete}
            onBack={handleBackToQuantitySelection}
          />
        )}

        {currentState === APP_STATES.SESSION_HISTORY && (
          <SessionHistory
            onBack={handleBackFromHistory}
          />
        )}
      </main>

      {/* Footer with Islamic greeting */}
      <footer className="max-w-md mx-auto px-4 py-4 text-center">
        <p className="text-sage-500 text-sm">
          بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
        </p>
        <p className="text-sage-400 text-xs mt-1">
          In the name of Allah, the Most Gracious, the Most Merciful
        </p>
      </footer>
    </div>
  )
}

export default App

