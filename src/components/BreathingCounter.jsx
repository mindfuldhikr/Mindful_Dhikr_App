import React, { useState, useEffect, useRef, useCallback } from 'react'
import useAudio from '../hooks/useAudio'
import useAccessibilityText from '../hooks/useAccessibilityText'
import useAppLifecycle from '../hooks/useAppLifecycle'
import useSessionHistory from '../hooks/useSessionHistory'
import SettingsPanel from './SettingsPanel'

// Breathing cycle phases
const PHASES = {
  INHALE: 'inhale',
  EXHALE: 'exhale'
}

// Breathing instructions
const BREATHING_INSTRUCTIONS = {
  [PHASES.INHALE]: 'Breathe In',
  [PHASES.EXHALE]: 'Breathe Out & Recite'
}

function BreathingCounter({ dhikr, targetCount, onSessionComplete, onBack }) {
  // Session state
  const [currentCount, setCurrentCount] = useState(0)
  const [currentPhase, setCurrentPhase] = useState(PHASES.INHALE)
  const [isActive, setIsActive] = useState(false)
  const [isPaused, setIsPaused] = useState(false)
  const [timeRemaining, setTimeRemaining] = useState(4) // seconds in current phase
  const [sessionStarted, setSessionStarted] = useState(false)
  const [isSettingsOpen, setIsSettingsOpen] = useState(false)
  const [sessionStartTime, setSessionStartTime] = useState(null)

  // Refs for cleanup
  const intervalRef = useRef(null)
  const phaseTimeoutRef = useRef(null)

  // Audio system
  const {
    isAudioEnabled,
    selectedVoice,
    volume,
    isLoading: audioLoading,
    audioError,
    setIsAudioEnabled,
    setSelectedVoice,
    setVolume,
    preloadAudio,
    playDhikrAudio,
    stopAudio
  } = useAudio()

  // Accessibility text system
  const {
    showTransliteration,
    showTranslation,
    toggleTransliteration,
    toggleTranslation,
    getExhaleText
  } = useAccessibilityText()

  // Session history system
  const { addSession } = useSessionHistory()

  // App lifecycle management
  const { resetLifecycleState } = useAppLifecycle({
    isSessionActive: isActive && sessionStarted,
    onAppHidden: useCallback(() => {
      if (isActive && !isPaused) {
        setIsPaused(true)
        stopAudio()
      }
    }, [isActive, isPaused, stopAudio]),
    onAppVisible: useCallback(() => {
      // Don't auto-resume - let user choose when they're ready
      // The pause overlay will show with resume option
    }, [])
  })

  // Calculate progress
  const progress = (currentCount / targetCount) * 100

  // Preload audio when component mounts
  useEffect(() => {
    if (dhikr?.id) {
      preloadAudio(dhikr.id)
    }
  }, [dhikr?.id, preloadAudio])

  // Start breathing session
  const startSession = useCallback(() => {
    setIsActive(true)
    setSessionStarted(true)
    setCurrentPhase(PHASES.INHALE)
    setTimeRemaining(4)
    setSessionStartTime(new Date())
  }, [])

  // Pause/Resume session
  const togglePause = useCallback(() => {
    setIsPaused(prev => !prev)
  }, [])

  // End session early
  const endSession = useCallback(() => {
    setIsActive(false)
    setIsPaused(false)
    stopAudio() // Stop any playing audio
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
    }
    if (phaseTimeoutRef.current) {
      clearTimeout(phaseTimeoutRef.current)
    }
  }, [stopAudio])

  // Complete session
  const completeSession = useCallback(() => {
    // Save session to history
    if (sessionStartTime) {
      const sessionData = {
        dhikrId: dhikr.id,
        dhikrName: dhikr.name,
        dhikrArabic: dhikr.arabic,
        targetCount,
        completedCount: currentCount,
        startTime: sessionStartTime,
        duration: Math.floor((new Date() - sessionStartTime) / 1000),
        audioEnabled: isAudioEnabled,
        selectedVoice
      }
      addSession(sessionData)
    }

    resetLifecycleState() // Reset app lifecycle tracking
    endSession()
    onSessionComplete()
  }, [endSession, onSessionComplete, resetLifecycleState, sessionStartTime, dhikr, targetCount, currentCount, isAudioEnabled, selectedVoice, addSession])

  // Handle breathing cycle progression
  useEffect(() => {
    if (!isActive || isPaused) {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
      if (phaseTimeoutRef.current) {
        clearTimeout(phaseTimeoutRef.current)
      }
      return
    }

    // Timer for current phase countdown
    intervalRef.current = setInterval(() => {
      setTimeRemaining(prev => {
        if (prev <= 1) {
          // Phase complete, switch to next phase
          if (currentPhase === PHASES.INHALE) {
            // Starting exhale phase - play audio if enabled
            setCurrentPhase(PHASES.EXHALE)
            if (isAudioEnabled && dhikr?.id) {
              playDhikrAudio(dhikr.id)
            }
            return 4 // 4 seconds for exhale
          } else {
            // Exhale complete - increment counter and start new cycle
            setCurrentCount(prevCount => {
              const newCount = prevCount + 1
              if (newCount >= targetCount) {
                // Session complete!
                setTimeout(completeSession, 100)
                return newCount
              }
              return newCount
            })
            setCurrentPhase(PHASES.INHALE)
            return 4 // 4 seconds for inhale
          }
        }
        return prev - 1
      })
    }, 1000)

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [isActive, isPaused, currentPhase, targetCount, completeSession, isAudioEnabled, dhikr?.id, playDhikrAudio])

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
      if (phaseTimeoutRef.current) {
        clearTimeout(phaseTimeoutRef.current)
      }
    }
  }, [])

  // Session completed state
  if (currentCount >= targetCount && sessionStarted) {
    return (
      <SessionComplete 
        dhikr={dhikr}
        completedCount={currentCount}
        onNewSession={completeSession}
        onBack={onBack}
      />
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <button
          onClick={onBack}
          className="mb-4 text-sage-500 hover:text-sage-700 transition-colors"
        >
          ← Back to Quantity
        </button>
        
        <div className="arabic-text text-2xl font-bold text-sage-800 mb-2">
          {dhikr.arabic}
        </div>
        <div className="transliteration-text text-lg text-sage-700">
          {dhikr.transliteration}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-lg">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sage-600 font-medium">Progress</span>
          <span className="text-sage-800 font-bold">
            {currentCount} / {targetCount}
          </span>
        </div>
        <div className="w-full bg-sage-200 rounded-full h-3">
          <div
            className="bg-gradient-to-r from-primary-500 to-secondary-500 h-3 rounded-full transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>

      {/* Breathing Guide */}
      <div className="flex flex-col items-center space-y-6">
        {!sessionStarted ? (
          // Start Session View
          <div className="text-center space-y-6">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg">
              <h3 className="text-xl font-semibold text-sage-800 mb-4">
                Ready to Begin?
              </h3>
              <p className="text-sage-600 mb-6 leading-relaxed">
                Follow the breathing guide: breathe in for 4 seconds, 
                then breathe out while reciting the dhikr for 4 seconds.
              </p>
              <button
                onClick={startSession}
                className="w-full bg-gradient-to-r from-primary-500 to-secondary-500 text-white font-semibold py-4 px-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 touch-button hover:scale-105"
              >
                Start Breathing Session
              </button>
            </div>
          </div>
        ) : (
          // Active Session View
          <>
            {/* Breathing Circle */}
            <div className="relative">
              <BreathingCircle 
                phase={currentPhase} 
                isActive={isActive && !isPaused}
                timeRemaining={timeRemaining}
              />
            </div>

            {/* Phase Instruction */}
            <div className="text-center">
              <div className="text-2xl font-bold text-sage-800 mb-2">
                {BREATHING_INSTRUCTIONS[currentPhase]}
              </div>
              {currentPhase === PHASES.EXHALE && (
                <div className="space-y-1">
                  {getExhaleText(dhikr).map((textItem, index) => (
                    <div key={index} className={textItem.className}>
                      {textItem.text}
                    </div>
                  ))}
                </div>
              )}
              <div className="text-sage-500 text-lg mt-2">
                {timeRemaining}s
              </div>
            </div>

            {/* Session Controls */}
            <div className="flex space-x-3">
              <button
                onClick={togglePause}
                className={`
                  flex-1 py-3 px-6 rounded-xl font-semibold transition-all duration-300 touch-button
                  ${isPaused 
                    ? 'bg-primary-500 text-white hover:bg-primary-600' 
                    : 'bg-amber-500 text-white hover:bg-amber-600'
                  }
                `}
              >
                {isPaused ? 'Resume' : 'Pause'}
              </button>
              
              <button
                onClick={endSession}
                className="flex-1 py-3 px-6 rounded-xl font-semibold bg-rose-500 text-white hover:bg-rose-600 transition-all duration-300 touch-button"
              >
                End Session
              </button>
            </div>

            {/* Floating Settings Button */}
            <div className="fixed bottom-6 right-6 z-30">
              <button
                onClick={() => setIsSettingsOpen(true)}
                className="w-14 h-14 bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center border border-sage-200 hover:bg-white touch-button"
                aria-label="Open settings"
              >
                <span className="text-2xl">⚙️</span>
              </button>
            </div>

            {/* Pause Overlay */}
            {isPaused && (
              <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
                <div className="bg-white rounded-2xl p-8 mx-4 text-center shadow-2xl max-w-sm">
                  <div className="text-4xl mb-4">⏸️</div>
                  <h3 className="text-xl font-semibold text-sage-800 mb-2">
                    Session Paused
                  </h3>
                  <p className="text-sage-600 mb-4 text-sm leading-relaxed">
                    Your progress has been saved. Take your time and resume when you're ready to continue your dhikr practice.
                  </p>
                  
                  {/* Progress indicator in pause overlay */}
                  <div className="bg-sage-50 rounded-lg p-3 mb-6">
                    <div className="text-sage-700 font-medium text-sm mb-1">
                      Progress: {currentCount} / {targetCount}
                    </div>
                    <div className="w-full bg-sage-200 rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-primary-500 to-secondary-500 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${progress}%` }}
                      ></div>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <button
                      onClick={togglePause}
                      className="w-full bg-primary-500 text-white font-semibold py-3 px-6 rounded-xl hover:bg-primary-600 transition-colors touch-button"
                    >
                      Resume Session
                    </button>
                    
                    <button
                      onClick={endSession}
                      className="w-full bg-sage-200 text-sage-700 font-medium py-2 px-6 rounded-lg hover:bg-sage-300 transition-colors touch-button text-sm"
                    >
                      End Session
                    </button>
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {/* Settings Panel */}
      <SettingsPanel
        // Audio settings
        isAudioEnabled={isAudioEnabled}
        selectedVoice={selectedVoice}
        volume={volume}
        onToggleAudio={setIsAudioEnabled}
        onVoiceChange={setSelectedVoice}
        onVolumeChange={setVolume}
        audioError={audioError}
        
        // Accessibility settings
        showTransliteration={showTransliteration}
        showTranslation={showTranslation}
        onToggleTransliteration={toggleTransliteration}
        onToggleTranslation={toggleTranslation}
        
        // Panel control
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
      />
    </div>
  )
}

// Animated breathing circle component
function BreathingCircle({ phase, isActive, timeRemaining }) {
  const isInhale = phase === PHASES.INHALE
  const circleSize = isInhale ? 'w-48 h-48' : 'w-40 h-40'
  const circleColor = isInhale ? 'from-primary-300 to-primary-500' : 'from-secondary-300 to-secondary-500'

  return (
    <div className="relative flex items-center justify-center">
      {/* Outer ring */}
      <div className="w-56 h-56 rounded-full border-4 border-sage-200 absolute"></div>
      
      {/* Breathing circle */}
      <div
        className={`
          ${circleSize} rounded-full bg-gradient-to-br ${circleColor}
          transition-all duration-1000 ease-in-out
          flex items-center justify-center shadow-2xl
          ${isActive ? '' : 'opacity-70'}
        `}
      >
        {/* Center dot */}
        <div className="w-4 h-4 rounded-full bg-white/80"></div>
      </div>

      {/* Progress ring */}
      <svg className="absolute w-56 h-56 -rotate-90">
        <circle
          cx="112"
          cy="112"
          r="108"
          stroke="currentColor"
          strokeWidth="4"
          fill="none"
          className="text-sage-300"
        />
        <circle
          cx="112"
          cy="112"
          r="108"
          stroke="currentColor"
          strokeWidth="4"
          fill="none"
          strokeLinecap="round"
          className={isInhale ? 'text-primary-500' : 'text-secondary-500'}
          style={{
            strokeDasharray: `${2 * Math.PI * 108}`,
            strokeDashoffset: `${2 * Math.PI * 108 * (timeRemaining / 4)}`,
            transition: 'stroke-dashoffset 1s linear'
          }}
        />
      </svg>
    </div>
  )
}

// Session completion component
function SessionComplete({ dhikr, completedCount, onNewSession, onBack }) {
  return (
    <div className="text-center space-y-6">
      {/* Completion celebration */}
      <div className="bg-gradient-to-br from-primary-50 to-secondary-50 rounded-2xl p-8 shadow-lg">
        <div className="text-6xl mb-4">🤲</div>
        <h2 className="text-2xl font-bold text-sage-800 mb-2">
          Session Complete!
        </h2>
        <p className="text-sage-600 mb-4">
          You have completed {completedCount} recitations
        </p>
        
        <div className="arabic-text text-2xl font-bold text-sage-800 mb-2">
          {dhikr.arabic}
        </div>
        <div className="transliteration-text text-lg text-sage-700">
          {dhikr.transliteration}
        </div>
      </div>

      {/* Islamic blessing */}
      <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-lg">
        <div className="arabic-text text-lg text-sage-700 mb-2">
          بَارَكَ ٱللَّٰهُ فِيكَ
        </div>
        <div className="text-sage-600 text-sm">
          May Allah bless you
        </div>
      </div>

      {/* Action buttons */}
      <div className="space-y-3">
        <button
          onClick={onNewSession}
          className="w-full bg-gradient-to-r from-primary-500 to-secondary-500 text-white font-semibold py-4 px-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 touch-button hover:scale-105"
        >
          Start New Session
        </button>
        
        <button
          onClick={onBack}
          className="w-full bg-sage-200 text-sage-700 font-semibold py-3 px-6 rounded-xl hover:bg-sage-300 transition-colors touch-button"
        >
          Back to Settings
        </button>
      </div>
    </div>
  )
}

export default BreathingCounter
