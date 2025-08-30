import { useState, useCallback } from 'react'

/**
 * Custom hook for managing accessibility text preferences
 * Handles transliteration and translation display settings
 */
function useAccessibilityText() {
  const [showTransliteration, setShowTransliteration] = useState(true)
  const [showTranslation, setShowTranslation] = useState(true)

  /**
   * Toggle transliteration display
   */
  const toggleTransliteration = useCallback(() => {
    setShowTransliteration(prev => !prev)
  }, [])

  /**
   * Toggle translation display
   */
  const toggleTranslation = useCallback(() => {
    setShowTranslation(prev => !prev)
  }, [])

  /**
   * Get display text for dhikr based on current preferences
   */
  const getDisplayText = useCallback((dhikr) => {
    const displayText = {
      arabic: dhikr.arabic,
      transliteration: showTransliteration ? dhikr.transliteration : null,
      translation: showTranslation ? dhikr.translation : null
    }

    return displayText
  }, [showTransliteration, showTranslation])

  /**
   * Get accessibility text for exhale phase
   * Returns only the text that should be shown during breathing
   */
  const getExhaleText = useCallback((dhikr) => {
    const exhaleText = []
    
    // Always show Arabic
    exhaleText.push({
      type: 'arabic',
      text: dhikr.arabic,
      className: 'arabic-text text-2xl font-bold text-sage-800 mb-2'
    })

    // Add transliteration if enabled
    if (showTransliteration) {
      exhaleText.push({
        type: 'transliteration',
        text: dhikr.transliteration,
        className: 'transliteration-text text-lg text-sage-700 mb-1'
      })
    }

    // Add translation if enabled
    if (showTranslation) {
      exhaleText.push({
        type: 'translation',
        text: dhikr.translation,
        className: 'text-sm text-sage-600'
      })
    }

    return exhaleText
  }, [showTransliteration, showTranslation])

  /**
   * Reset all settings to defaults
   */
  const resetToDefaults = useCallback(() => {
    setShowTransliteration(true)
    setShowTranslation(true)
  }, [])

  return {
    // State
    showTransliteration,
    showTranslation,
    
    // Actions
    toggleTransliteration,
    toggleTranslation,
    resetToDefaults,
    
    // Computed
    getDisplayText,
    getExhaleText
  }
}

export default useAccessibilityText
