import React from 'react'

// Dhikr data with Arabic text, transliteration, and translation
const DHIKR_OPTIONS = [
  {
    id: 'subhan_allah',
    arabic: 'سُبْحَانَ ٱللَّٰهِ',
    transliteration: 'Subhan Allah',
    translation: 'Glory to Allah',
    meaning: 'Declaring Allah free from any imperfection',
    color: 'primary'
  },
  {
    id: 'alhamdulillah',
    arabic: 'ٱلْحَمْدُ لِلَّٰهِ',
    transliteration: 'Alhamdulillah',
    translation: 'Praise to Allah',
    meaning: 'All praise and thanks belong to Allah',
    color: 'secondary'
  },
  {
    id: 'allahu_akbar',
    arabic: 'ٱللَّٰهُ أَكْبَرُ',
    transliteration: 'Allahu Akbar',
    translation: 'Allah is Greatest',
    meaning: 'Allah is greater than everything',
    color: 'sage'
  }
]

function DhikrSelector({ selectedDhikr, onDhikrSelected, onShowHistory }) {
  return (
    <div className="space-y-6">
      {/* Instructions */}
      <div className="text-center mb-8">
        <h2 className="text-2xl font-semibold text-sage-800 mb-2">
          Choose Your Dhikr
        </h2>
        <p className="text-sage-600">
          Select the remembrance you'd like to practice with guided breathing
        </p>
      </div>

      {/* Dhikr Options */}
      <div className="space-y-4">
        {DHIKR_OPTIONS.map((dhikr) => (
          <DhikrCard
            key={dhikr.id}
            dhikr={dhikr}
            isSelected={selectedDhikr?.id === dhikr.id}
            onSelect={() => onDhikrSelected(dhikr)}
          />
        ))}
      </div>

      {/* Session History Button */}
      <div className="flex justify-center">
        <button
          onClick={onShowHistory}
          className="flex items-center space-x-2 px-6 py-3 bg-white/80 backdrop-blur-sm rounded-xl shadow-lg hover:shadow-xl border border-sage-200 hover:bg-sage-50 transition-all duration-300 touch-button"
        >
          <span className="text-lg">📊</span>
          <span className="font-medium text-sage-700">View Session History</span>
        </button>
      </div>

      {/* Information about dhikr practice */}
      <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4 mt-8">
        <h3 className="text-lg font-semibold text-sage-800 mb-2 text-center">
          About Dhikr Practice
        </h3>
        <p className="text-sage-600 text-sm leading-relaxed text-center">
          Dhikr is the remembrance of Allah through repetition of His names and attributes. 
          This app guides you through mindful dhikr with synchronized breathing to enhance 
          spiritual focus and inner peace.
        </p>
      </div>
    </div>
  )
}

// Individual dhikr card component
function DhikrCard({ dhikr, isSelected, onSelect }) {
  const colorClasses = {
    primary: 'border-primary-300 bg-primary-50 hover:bg-primary-100',
    secondary: 'border-secondary-300 bg-secondary-50 hover:bg-secondary-100',
    sage: 'border-sage-300 bg-sage-50 hover:bg-sage-100'
  }

  const selectedColorClasses = {
    primary: 'border-primary-500 bg-primary-100 shadow-primary-200/50',
    secondary: 'border-secondary-500 bg-secondary-100 shadow-secondary-200/50',
    sage: 'border-sage-500 bg-sage-100 shadow-sage-200/50'
  }

  return (
    <button
      onClick={onSelect}
      className={`
        w-full p-6 rounded-2xl border-2 transition-all duration-300 
        touch-button no-select shadow-lg hover:shadow-xl
        ${isSelected 
          ? selectedColorClasses[dhikr.color] 
          : `bg-white/80 border-sage-200 hover:${colorClasses[dhikr.color]}`
        }
        ${isSelected ? 'scale-105' : 'hover:scale-102'}
      `}
    >
      {/* Arabic Text */}
      <div className="arabic-text text-4xl font-bold text-sage-800 mb-3">
        {dhikr.arabic}
      </div>

      {/* Transliteration */}
      <div className="transliteration-text text-xl text-sage-700 mb-2">
        {dhikr.transliteration}
      </div>

      {/* Translation */}
      <div className="text-sage-600 font-medium mb-2">
        {dhikr.translation}
      </div>

      {/* Meaning */}
      <div className="text-sage-500 text-sm">
        {dhikr.meaning}
      </div>

      {/* Selection indicator */}
      {isSelected && (
        <div className="mt-4 flex justify-center">
          <div className="w-2 h-2 rounded-full bg-primary-500 animate-pulse-gentle"></div>
        </div>
      )}
    </button>
  )
}

export default DhikrSelector

