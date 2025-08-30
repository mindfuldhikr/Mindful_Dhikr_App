import { useState, useEffect, useCallback } from 'react'

/**
 * Custom hook for managing dhikr session history
 * Handles local storage, session tracking, and history management
 */
function useSessionHistory() {
  const [sessions, setSessions] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  // Local storage key
  const STORAGE_KEY = 'mindful_dhikr_sessions'

  /**
   * Session data structure:
   * {
   *   id: string (timestamp-based unique ID)
   *   dhikrId: string (subhan_allah, alhamdulillah, allahu_akbar)
   *   dhikrName: string (display name)
   *   dhikrArabic: string (Arabic text)
   *   targetCount: number
   *   completedCount: number
   *   startTime: Date
   *   endTime: Date
   *   duration: number (in seconds)
   *   isCompleted: boolean
   *   audioEnabled: boolean
   *   selectedVoice: string (male/female)
   * }
   */

  /**
   * Load sessions from localStorage on mount
   */
  useEffect(() => {
    try {
      const savedSessions = localStorage.getItem(STORAGE_KEY)
      if (savedSessions) {
        const parsedSessions = JSON.parse(savedSessions)
        // Convert date strings back to Date objects
        const sessionsWithDates = parsedSessions.map(session => ({
          ...session,
          startTime: new Date(session.startTime),
          endTime: new Date(session.endTime)
        }))
        setSessions(sessionsWithDates)
      }
    } catch (error) {
      console.warn('Failed to load session history:', error)
      setSessions([])
    } finally {
      setIsLoading(false)
    }
  }, [])

  /**
   * Save sessions to localStorage whenever sessions change
   */
  useEffect(() => {
    if (!isLoading) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(sessions))
      } catch (error) {
        console.warn('Failed to save session history:', error)
      }
    }
  }, [sessions, isLoading])

  /**
   * Add a new completed session
   */
  const addSession = useCallback((sessionData) => {
    const newSession = {
      id: `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      ...sessionData,
      endTime: new Date(),
      isCompleted: sessionData.completedCount >= sessionData.targetCount
    }

    setSessions(prevSessions => [newSession, ...prevSessions])
    return newSession.id
  }, [])

  /**
   * Delete a session by ID
   */
  const deleteSession = useCallback((sessionId) => {
    setSessions(prevSessions => 
      prevSessions.filter(session => session.id !== sessionId)
    )
  }, [])

  /**
   * Clear all session history
   */
  const clearAllSessions = useCallback(() => {
    setSessions([])
  }, [])

  /**
   * Get sessions filtered by date range
   */
  const getSessionsByDateRange = useCallback((startDate, endDate) => {
    return sessions.filter(session => {
      const sessionDate = session.startTime
      return sessionDate >= startDate && sessionDate <= endDate
    })
  }, [sessions])

  /**
   * Get sessions by dhikr type
   */
  const getSessionsByDhikr = useCallback((dhikrId) => {
    return sessions.filter(session => session.dhikrId === dhikrId)
  }, [sessions])

  /**
   * Get today's sessions
   */
  const getTodaySessions = useCallback(() => {
    const today = new Date()
    const startOfDay = new Date(today.getFullYear(), today.getMonth(), today.getDate())
    const endOfDay = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1)
    
    return getSessionsByDateRange(startOfDay, endOfDay)
  }, [getSessionsByDateRange])

  /**
   * Get session statistics
   */
  const getSessionStats = useCallback(() => {
    const totalSessions = sessions.length
    const completedSessions = sessions.filter(s => s.isCompleted).length
    const totalDhikrCount = sessions.reduce((sum, s) => sum + s.completedCount, 0)
    const totalDuration = sessions.reduce((sum, s) => sum + s.duration, 0)
    
    // Calculate average session duration
    const avgDuration = totalSessions > 0 ? totalDuration / totalSessions : 0
    
    // Get most practiced dhikr
    const dhikrCounts = sessions.reduce((acc, session) => {
      acc[session.dhikrId] = (acc[session.dhikrId] || 0) + session.completedCount
      return acc
    }, {})
    
    const mostPracticedDhikr = Object.entries(dhikrCounts)
      .sort(([,a], [,b]) => b - a)[0]?.[0] || null

    // Calculate streak (consecutive days with sessions)
    const streak = calculateStreak()

    return {
      totalSessions,
      completedSessions,
      totalDhikrCount,
      totalDuration,
      avgDuration,
      mostPracticedDhikr,
      streak,
      dhikrCounts
    }
  }, [sessions])

  /**
   * Calculate current streak of consecutive days with sessions
   */
  const calculateStreak = useCallback(() => {
    if (sessions.length === 0) return 0

    const sortedSessions = [...sessions].sort((a, b) => b.startTime - a.startTime)
    const sessionDates = [...new Set(sortedSessions.map(session => 
      session.startTime.toDateString()
    ))]

    let streak = 0
    const today = new Date().toDateString()
    let currentDate = new Date()

    for (let i = 0; i < sessionDates.length; i++) {
      const sessionDate = sessionDates[i]
      const expectedDate = currentDate.toDateString()

      if (sessionDate === expectedDate) {
        streak++
        currentDate.setDate(currentDate.getDate() - 1)
      } else if (sessionDate === today && i === 0) {
        // If today has sessions, continue checking
        continue
      } else {
        break
      }
    }

    return streak
  }, [sessions])

  return {
    // State
    sessions,
    isLoading,
    
    // Actions
    addSession,
    deleteSession,
    clearAllSessions,
    
    // Queries
    getSessionsByDateRange,
    getSessionsByDhikr,
    getTodaySessions,
    getSessionStats
  }
}

export default useSessionHistory

