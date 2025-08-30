import { useEffect, useCallback, useRef } from 'react'

/**
 * Custom hook for managing app lifecycle events
 * Handles visibility changes, focus/blur, and mobile app switching
 */
function useAppLifecycle({ 
  onAppHidden, 
  onAppVisible, 
  isSessionActive = false 
}) {
  const wasHiddenRef = useRef(false)
  const visibilityTimeoutRef = useRef(null)

  /**
   * Handle visibility change events
   * Detects when user switches tabs, minimizes app, or switches apps on mobile
   */
  const handleVisibilityChange = useCallback(() => {
    if (document.hidden) {
      // App is now hidden
      if (isSessionActive && !wasHiddenRef.current) {
        wasHiddenRef.current = true
        
        // Small delay to avoid false positives from quick tab switches
        visibilityTimeoutRef.current = setTimeout(() => {
          if (document.hidden && isSessionActive) {
            onAppHidden?.()
          }
        }, 100)
      }
    } else {
      // App is now visible
      if (visibilityTimeoutRef.current) {
        clearTimeout(visibilityTimeoutRef.current)
        visibilityTimeoutRef.current = null
      }
      
      if (wasHiddenRef.current && isSessionActive) {
        wasHiddenRef.current = false
        onAppVisible?.()
      }
    }
  }, [isSessionActive, onAppHidden, onAppVisible])

  /**
   * Handle window focus/blur events
   * Additional layer of detection for app switching
   */
  const handleFocus = useCallback(() => {
    if (wasHiddenRef.current && isSessionActive) {
      wasHiddenRef.current = false
      onAppVisible?.()
    }
  }, [isSessionActive, onAppVisible])

  const handleBlur = useCallback(() => {
    if (isSessionActive && !wasHiddenRef.current) {
      wasHiddenRef.current = true
      // Immediate blur detection (faster than visibility change)
      onAppHidden?.()
    }
  }, [isSessionActive, onAppHidden])

  /**
   * Handle beforeunload event
   * Triggered when user closes tab/app
   */
  const handleBeforeUnload = useCallback((e) => {
    if (isSessionActive) {
      // Trigger app hidden callback for session preservation
      onAppHidden?.()
      
      // Show confirmation dialog (modern browsers may not show custom message)
      e.preventDefault()
      e.returnValue = 'Your dhikr session is in progress. Are you sure you want to leave?'
      return e.returnValue
    }
  }, [isSessionActive, onAppHidden])

  /**
   * Handle page unload
   * Final cleanup when page is actually unloading
   */
  const handleUnload = useCallback(() => {
    if (isSessionActive) {
      onAppHidden?.()
    }
  }, [isSessionActive, onAppHidden])

  // Set up event listeners
  useEffect(() => {
    // Visibility API - most reliable for tab switching and mobile app switching
    document.addEventListener('visibilitychange', handleVisibilityChange)
    
    // Focus/blur events - additional coverage
    window.addEventListener('focus', handleFocus)
    window.addEventListener('blur', handleBlur)
    
    // Unload events - for closing the app
    window.addEventListener('beforeunload', handleBeforeUnload)
    window.addEventListener('unload', handleUnload)

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange)
      window.removeEventListener('focus', handleFocus)
      window.removeEventListener('blur', handleBlur)
      window.removeEventListener('beforeunload', handleBeforeUnload)
      window.removeEventListener('unload', handleUnload)
      
      if (visibilityTimeoutRef.current) {
        clearTimeout(visibilityTimeoutRef.current)
      }
    }
  }, [handleVisibilityChange, handleFocus, handleBlur, handleBeforeUnload, handleUnload])

  /**
   * Manual reset function for when session ends
   */
  const resetLifecycleState = useCallback(() => {
    wasHiddenRef.current = false
    if (visibilityTimeoutRef.current) {
      clearTimeout(visibilityTimeoutRef.current)
      visibilityTimeoutRef.current = null
    }
  }, [])

  return {
    resetLifecycleState,
    isAppHidden: document.hidden,
    isAppVisible: !document.hidden
  }
}

export default useAppLifecycle

