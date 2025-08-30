import React, { useState } from 'react'
import useSessionHistory from '../hooks/useSessionHistory'

function SessionHistory({ onBack }) {
  const {
    sessions,
    isLoading,
    deleteSession,
    clearAllSessions,
    getTodaySessions,
    getSessionStats
  } = useSessionHistory()

  const [showConfirmClear, setShowConfirmClear] = useState(false)
  const [filter, setFilter] = useState('all') // 'all', 'today', 'completed'

  // Get filtered sessions
  const getFilteredSessions = () => {
    switch (filter) {
      case 'today':
        return getTodaySessions()
      case 'completed':
        return sessions.filter(session => session.isCompleted)
      default:
        return sessions
    }
  }

  const filteredSessions = getFilteredSessions()
  const stats = getSessionStats()

  // Format duration helper
  const formatDuration = (seconds) => {
    if (seconds < 60) return `${seconds}s`
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = seconds % 60
    return `${minutes}m ${remainingSeconds}s`
  }

  // Format date helper
  const formatDate = (date) => {
    const now = new Date()
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
    const sessionDate = new Date(date.getFullYear(), date.getMonth(), date.getDate())
    
    if (sessionDate.getTime() === today.getTime()) {
      return `Today at ${date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`
    } else if (sessionDate.getTime() === today.getTime() - 24 * 60 * 60 * 1000) {
      return `Yesterday at ${date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`
    } else {
      return date.toLocaleDateString([], { 
        month: 'short', 
        day: 'numeric', 
        hour: '2-digit', 
        minute: '2-digit' 
      })
    }
  }

  // Get dhikr emoji
  const getDhikrEmoji = (dhikrId) => {
    const emojiMap = {
      'subhan_allah': '✨',
      'alhamdulillah': '🤲',
      'allahu_akbar': '🌟'
    }
    return emojiMap[dhikrId] || '📿'
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-sage-600">Loading session history...</div>
      </div>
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
          ← Back to Home
        </button>
        
        <h1 className="text-2xl font-bold text-sage-800 mb-2">
          Session History
        </h1>
        <p className="text-sage-600">
          Track your dhikr practice journey
        </p>
      </div>

      {/* Statistics Cards */}
      {sessions.length > 0 && (
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-lg text-center">
            <div className="text-2xl font-bold text-primary-600 mb-1">
              {stats.totalSessions}
            </div>
            <div className="text-sm text-sage-600">Total Sessions</div>
          </div>
          
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-lg text-center">
            <div className="text-2xl font-bold text-secondary-600 mb-1">
              {stats.totalDhikrCount}
            </div>
            <div className="text-sm text-sage-600">Total Dhikr</div>
          </div>
          
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-lg text-center">
            <div className="text-2xl font-bold text-emerald-600 mb-1">
              {stats.streak}
            </div>
            <div className="text-sm text-sage-600">Day Streak</div>
          </div>
          
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-lg text-center">
            <div className="text-2xl font-bold text-amber-600 mb-1">
              {formatDuration(Math.round(stats.avgDuration))}
            </div>
            <div className="text-sm text-sage-600">Avg Duration</div>
          </div>
        </div>
      )}

      {/* Filter Tabs */}
      {sessions.length > 0 && (
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-2 shadow-lg">
          <div className="flex space-x-1">
            {[
              { key: 'all', label: 'All', count: sessions.length },
              { key: 'today', label: 'Today', count: getTodaySessions().length },
              { key: 'completed', label: 'Completed', count: sessions.filter(s => s.isCompleted).length }
            ].map(({ key, label, count }) => (
              <button
                key={key}
                onClick={() => setFilter(key)}
                className={`
                  flex-1 py-2 px-3 rounded-xl text-sm font-medium transition-all duration-200
                  ${filter === key
                    ? 'bg-primary-500 text-white shadow-md'
                    : 'text-sage-600 hover:text-sage-800 hover:bg-sage-50'
                  }
                `}
              >
                {label} ({count})
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Sessions List */}
      <div className="space-y-3">
        {filteredSessions.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">📿</div>
            <h3 className="text-xl font-semibold text-sage-800 mb-2">
              {sessions.length === 0 ? 'No Sessions Yet' : 'No Sessions Found'}
            </h3>
            <p className="text-sage-600 mb-6">
              {sessions.length === 0 
                ? 'Start your first dhikr session to see your practice history here.'
                : 'Try adjusting your filter to see more sessions.'
              }
            </p>
            {sessions.length === 0 && (
              <button
                onClick={onBack}
                className="bg-gradient-to-r from-primary-500 to-secondary-500 text-white font-semibold py-3 px-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 touch-button"
              >
                Start Your First Session
              </button>
            )}
          </div>
        ) : (
          filteredSessions.map((session) => (
            <SessionCard
              key={session.id}
              session={session}
              onDelete={() => deleteSession(session.id)}
              formatDate={formatDate}
              formatDuration={formatDuration}
              getDhikrEmoji={getDhikrEmoji}
            />
          ))
        )}
      </div>

      {/* Clear All Button */}
      {sessions.length > 0 && (
        <div className="pt-6 border-t border-sage-200">
          <button
            onClick={() => setShowConfirmClear(true)}
            className="w-full py-3 px-4 bg-rose-50 text-rose-600 font-medium rounded-xl hover:bg-rose-100 transition-colors text-sm"
          >
            Clear All History
          </button>
        </div>
      )}

      {/* Confirm Clear Dialog */}
      {showConfirmClear && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-2xl">
            <div className="text-center">
              <div className="text-4xl mb-4">⚠️</div>
              <h3 className="text-lg font-semibold text-sage-800 mb-2">
                Clear All History?
              </h3>
              <p className="text-sage-600 mb-6 text-sm">
                This action cannot be undone. All your session history and statistics will be permanently deleted.
              </p>
              
              <div className="space-y-3">
                <button
                  onClick={() => {
                    clearAllSessions()
                    setShowConfirmClear(false)
                  }}
                  className="w-full bg-rose-500 text-white font-semibold py-3 px-4 rounded-xl hover:bg-rose-600 transition-colors"
                >
                  Yes, Clear All
                </button>
                
                <button
                  onClick={() => setShowConfirmClear(false)}
                  className="w-full bg-sage-200 text-sage-700 font-medium py-2 px-4 rounded-lg hover:bg-sage-300 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

// Individual session card component
function SessionCard({ session, onDelete, formatDate, formatDuration, getDhikrEmoji }) {
  const [showConfirmDelete, setShowConfirmDelete] = useState(false)
  
  const completionPercentage = Math.round((session.completedCount / session.targetCount) * 100)
  
  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-lg">
      <div className="flex items-start justify-between">
        <div className="flex items-start space-x-3 flex-1">
          <div className="text-2xl">
            {getDhikrEmoji(session.dhikrId)}
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-1">
              <h3 className="font-semibold text-sage-800 truncate">
                {session.dhikrName || session.dhikrId}
              </h3>
              <div className={`
                px-2 py-1 rounded-full text-xs font-medium
                ${session.isCompleted 
                  ? 'bg-emerald-100 text-emerald-700' 
                  : 'bg-amber-100 text-amber-700'
                }
              `}>
                {session.isCompleted ? 'Completed' : 'Partial'}
              </div>
            </div>
            
            <div className="arabic-text text-sage-700 mb-2 text-sm">
              {session.dhikrArabic}
            </div>
            
            <div className="flex items-center justify-between text-xs text-sage-500 mb-3">
              <span>{formatDate(session.startTime)}</span>
              <span>{formatDuration(session.duration)}</span>
            </div>
            
            {/* Progress bar */}
            <div className="mb-2">
              <div className="flex justify-between items-center mb-1">
                <span className="text-xs text-sage-600">
                  {session.completedCount} / {session.targetCount}
                </span>
                <span className="text-xs text-sage-600">
                  {completionPercentage}%
                </span>
              </div>
              <div className="w-full bg-sage-200 rounded-full h-2">
                <div
                  className={`
                    h-2 rounded-full transition-all duration-300
                    ${session.isCompleted 
                      ? 'bg-gradient-to-r from-emerald-400 to-emerald-500' 
                      : 'bg-gradient-to-r from-amber-400 to-amber-500'
                    }
                  `}
                  style={{ width: `${completionPercentage}%` }}
                ></div>
              </div>
            </div>
            
            {/* Session details */}
            <div className="flex items-center space-x-4 text-xs text-sage-500">
              {session.audioEnabled && (
                <span className="flex items-center space-x-1">
                  <span>🔊</span>
                  <span>{session.selectedVoice}</span>
                </span>
              )}
            </div>
          </div>
        </div>
        
        <button
          onClick={() => setShowConfirmDelete(true)}
          className="ml-2 p-2 text-sage-400 hover:text-rose-500 transition-colors"
          aria-label="Delete session"
        >
          🗑️
        </button>
      </div>
      
      {/* Confirm delete dialog */}
      {showConfirmDelete && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-2xl">
            <div className="text-center">
              <div className="text-4xl mb-4">🗑️</div>
              <h3 className="text-lg font-semibold text-sage-800 mb-2">
                Delete Session?
              </h3>
              <p className="text-sage-600 mb-6 text-sm">
                This session will be permanently removed from your history.
              </p>
              
              <div className="space-y-3">
                <button
                  onClick={() => {
                    onDelete()
                    setShowConfirmDelete(false)
                  }}
                  className="w-full bg-rose-500 text-white font-semibold py-3 px-4 rounded-xl hover:bg-rose-600 transition-colors"
                >
                  Delete Session
                </button>
                
                <button
                  onClick={() => setShowConfirmDelete(false)}
                  className="w-full bg-sage-200 text-sage-700 font-medium py-2 px-4 rounded-lg hover:bg-sage-300 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default SessionHistory

