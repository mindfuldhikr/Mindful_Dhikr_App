import { useState, useEffect, useRef, useCallback } from 'react'

/**
 * Custom hook for managing dhikr audio playback
 * Handles loading, playing, and error states for audio files
 */
function useAudio() {
  const [isAudioEnabled, setIsAudioEnabled] = useState(false)
  const [selectedVoice, setSelectedVoice] = useState('male') // 'male' or 'female'
  const [volume, setVolume] = useState(0.7)
  const [isLoading, setIsLoading] = useState(false)
  const [audioError, setAudioError] = useState(null)

  // Refs to store audio objects
  const audioRefs = useRef({})
  const currentAudioRef = useRef(null)

  // Audio file paths - In a real app, these would be actual audio files
  const AUDIO_PATHS = {
    subhan_allah: {
      male: '/audio/subhan_allah_male.mp3',
      female: '/audio/subhan_allah_female.mp3'
    },
    alhamdulillah: {
      male: '/audio/alhamdulillah_male.mp3',
      female: '/audio/alhamdulillah_female.mp3'
    },
    allahu_akbar: {
      male: '/audio/allahu_akbar_male.mp3',
      female: '/audio/allahu_akbar_female.mp3'
    }
  }

  /**
   * Preload audio files for smooth playback
   * This prevents delays during breathing sessions
   */
  const preloadAudio = useCallback(async (dhikrId) => {
    if (!dhikrId || !AUDIO_PATHS[dhikrId]) return

    setIsLoading(true)
    setAudioError(null)

    try {
      const maleAudio = new Audio(AUDIO_PATHS[dhikrId].male)
      const femaleAudio = new Audio(AUDIO_PATHS[dhikrId].female)

      // Configure audio properties
      [maleAudio, femaleAudio].forEach(audio => {
        audio.volume = volume
        audio.preload = 'auto'
        
        // Handle audio loading errors gracefully
        audio.addEventListener('error', (e) => {
          console.warn(`Audio file not found: ${audio.src}`)
          setAudioError(`Audio file not available`)
        })

        // Mark as loaded when ready
        audio.addEventListener('canplaythrough', () => {
          setIsLoading(false)
        })
      })

      // Store in refs for later use
      audioRefs.current[dhikrId] = {
        male: maleAudio,
        female: femaleAudio
      }

    } catch (error) {
      console.warn('Audio preloading failed:', error)
      setAudioError('Audio not available')
      setIsLoading(false)
    }
  }, [volume])

  /**
   * Play dhikr audio during exhale phase
   * Syncs with 4-second breathing timing
   */
  const playDhikrAudio = useCallback(async (dhikrId) => {
    if (!isAudioEnabled || !dhikrId || !audioRefs.current[dhikrId]) {
      return
    }

    try {
      const audioObj = audioRefs.current[dhikrId][selectedVoice]
      
      if (audioObj && audioObj.readyState >= 2) { // HAVE_CURRENT_DATA
        // Stop any currently playing audio
        if (currentAudioRef.current) {
          currentAudioRef.current.pause()
          currentAudioRef.current.currentTime = 0
        }

        // Reset audio to beginning and play
        audioObj.currentTime = 0
        audioObj.volume = volume
        
        const playPromise = audioObj.play()
        currentAudioRef.current = audioObj

        // Handle play promise (required for modern browsers)
        if (playPromise !== undefined) {
          await playPromise
        }
      }
    } catch (error) {
      console.warn('Audio playback failed:', error)
      // Don't throw error - continue session without audio
    }
  }, [isAudioEnabled, selectedVoice, volume])

  /**
   * Stop any currently playing audio
   */
  const stopAudio = useCallback(() => {
    if (currentAudioRef.current) {
      currentAudioRef.current.pause()
      currentAudioRef.current.currentTime = 0
      currentAudioRef.current = null
    }
  }, [])

  /**
   * Update volume for all loaded audio files
   */
  useEffect(() => {
    Object.values(audioRefs.current).forEach(dhikrAudios => {
      Object.values(dhikrAudios).forEach(audio => {
        if (audio) {
          audio.volume = volume
        }
      })
    })
  }, [volume])

  /**
   * Cleanup audio on unmount
   */
  useEffect(() => {
    return () => {
      stopAudio()
      // Clean up all audio objects
      Object.values(audioRefs.current).forEach(dhikrAudios => {
        Object.values(dhikrAudios).forEach(audio => {
          if (audio) {
            audio.pause()
            audio.src = ''
          }
        })
      })
      audioRefs.current = {}
    }
  }, [stopAudio])

  return {
    // State
    isAudioEnabled,
    selectedVoice,
    volume,
    isLoading,
    audioError,
    
    // Actions
    setIsAudioEnabled,
    setSelectedVoice,
    setVolume,
    preloadAudio,
    playDhikrAudio,
    stopAudio
  }
}

export default useAudio

