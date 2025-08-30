import React, { useState } from 'react'

/**
 * Floating settings panel for mid-session adjustments
 * Allows users to modify audio and text preferences without disrupting meditation
 */
function SettingsPanel({ 
  // Audio settings
  isAudioEnabled,
  selectedVoice,
  volume,
  onToggleAudio,
  onVoiceChange,
  onVolumeChange,
  audioError,
  
  // Accessibility settings
  showTransliteration,
  showTranslation,
  onToggleTransliteration,
  onToggleTranslation,
  
  // Panel control
  isOpen,
  onClose
}) {
  const [isDragging, setIsDragging] = useState(false)

  if (!isOpen) return null

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40"
        onClick={onClose}
      />
      
      {/* Settings Panel */}
      <div className="fixed bottom-0 left-0 right-0 z-50 animate-slide-up">
        <div className="bg-white rounded-t-3xl shadow-2xl max-w-md mx-auto">
          {/* Handle */}
          <div className="flex justify-center pt-3 pb-2">
            <div className="w-12 h-1 bg-sage-300 rounded-full"></div>
          </div>
          
          {/* Header */}
          <div className="px-6 pb-4 border-b border-sage-100">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-sage-800">
                Session Settings
              </h3>
              <button
                onClick={onClose}
                className="w-8 h-8 rounded-full bg-sage-100 hover:bg-sage-200 transition-colors flex items-center justify-center"
              >
                <span className="text-sage-600 text-lg">×</span>
              </button>
            </div>
            <p className="text-sage-500 text-sm mt-1">
              Adjust without interrupting your session
            </p>
          </div>
          
          {/* Settings Content */}
          <div className="px-6 py-4 space-y-6 max-h-96 overflow-y-auto">
            
            {/* Audio Settings */}
            <div className="space-y-4">
              <h4 className="font-medium text-sage-700 flex items-center">
                🔊 Audio Settings
              </h4>
              
              {/* Audio Toggle */}
              <div className="flex items-center justify-between">
                <span className="text-sage-600">Enable Audio Recitation</span>
                <ToggleSwitch 
                  isOn={isAudioEnabled} 
                  onToggle={onToggleAudio}
                  disabled={!!audioError}
                />
              </div>
              
              {/* Audio Error Message */}
              {audioError && (
                <div className="text-amber-600 text-sm bg-amber-50 p-3 rounded-lg">
                  ⚠️ {audioError}
                </div>
              )}
              
              {/* Voice Selection */}
              {isAudioEnabled && !audioError && (
                <div className="space-y-2">
                  <span className="text-sage-600 text-sm">Voice Selection</span>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => onVoiceChange('male')}
                      className={`
                        flex-1 py-2 px-4 rounded-lg font-medium transition-colors
                        ${selectedVoice === 'male'
                          ? 'bg-primary-500 text-white'
                          : 'bg-sage-100 text-sage-700 hover:bg-sage-200'
                        }
                      `}
                    >
                      Male Voice
                    </button>
                    <button
                      onClick={() => onVoiceChange('female')}
                      className={`
                        flex-1 py-2 px-4 rounded-lg font-medium transition-colors
                        ${selectedVoice === 'female'
                          ? 'bg-primary-500 text-white'
                          : 'bg-sage-100 text-sage-700 hover:bg-sage-200'
                        }
                      `}
                    >
                      Female Voice
                    </button>
                  </div>
                </div>
              )}
              
              {/* Volume Control */}
              {isAudioEnabled && !audioError && (
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sage-600 text-sm">Volume</span>
                    <span className="text-sage-500 text-sm">{Math.round(volume * 100)}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.1"
                    value={volume}
                    onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
                    className="w-full h-2 bg-sage-200 rounded-lg appearance-none cursor-pointer slider"
                  />
                </div>
              )}
            </div>
            
            {/* Text Display Settings */}
            <div className="space-y-4">
              <h4 className="font-medium text-sage-700 flex items-center">
                📝 Text Display
              </h4>
              
              {/* Transliteration Toggle */}
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-sage-600">Show Transliteration</span>
                  <div className="text-sage-500 text-sm">English pronunciation guide</div>
                </div>
                <ToggleSwitch 
                  isOn={showTransliteration} 
                  onToggle={onToggleTransliteration}
                />
              </div>
              
              {/* Translation Toggle */}
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-sage-600">Show Translation</span>
                  <div className="text-sage-500 text-sm">English meaning</div>
                </div>
                <ToggleSwitch 
                  isOn={showTranslation} 
                  onToggle={onToggleTranslation}
                />
              </div>
            </div>
            
            {/* Preview */}
            <div className="space-y-3">
              <h4 className="font-medium text-sage-700">Preview</h4>
              <div className="bg-sage-50 rounded-lg p-4 text-center">
                <div className="arabic-text text-xl font-bold text-sage-800 mb-2">
                  سُبْحَانَ ٱللَّٰهِ
                </div>
                {showTransliteration && (
                  <div className="transliteration-text text-sage-700 mb-1">
                    Subhan Allah
                  </div>
                )}
                {showTranslation && (
                  <div className="text-sage-600 text-sm">
                    Glory to Allah
                  </div>
                )}
              </div>
            </div>
          </div>
          
          {/* Safe area for mobile */}
          <div className="h-safe-area-inset-bottom"></div>
        </div>
      </div>
    </>
  )
}

/**
 * Reusable toggle switch component
 */
function ToggleSwitch({ isOn, onToggle, disabled = false }) {
  return (
    <button
      onClick={onToggle}
      disabled={disabled}
      className={`
        relative inline-flex h-6 w-11 items-center rounded-full transition-colors
        ${disabled 
          ? 'bg-sage-200 cursor-not-allowed opacity-50' 
          : isOn 
            ? 'bg-primary-500 hover:bg-primary-600' 
            : 'bg-sage-300 hover:bg-sage-400'
        }
      `}
    >
      <span
        className={`
          inline-block h-4 w-4 transform rounded-full bg-white transition-transform
          ${isOn ? 'translate-x-6' : 'translate-x-1'}
        `}
      />
    </button>
  )
}

export default SettingsPanel

