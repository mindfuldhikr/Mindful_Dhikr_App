import React, { useState, useEffect } from 'react'

// Common dhikr quantities with their significance
const SUGGESTED_QUANTITIES = [
  { value: 33, label: '33', significance: 'Traditional after prayer' },
  { value: 99, label: '99', significance: 'Beautiful Names of Allah' },
  { value: 100, label: '100', significance: 'Complete century' },
  { value: 1000, label: '1000', significance: 'Spiritual milestone' }
]

function QuantitySelector({ selectedDhikr, selectedQuantity, onQuantitySelected, onBack }) {
  const [quantity, setQuantity] = useState(selectedQuantity)
  const [isCustom, setIsCustom] = useState(false)

  // Check if current quantity matches a suggested value
  useEffect(() => {
    const isInSuggested = SUGGESTED_QUANTITIES.some(item => item.value === quantity)
    setIsCustom(!isInSuggested)
  }, [quantity])

  const handleQuantityChange = (newQuantity) => {
    // Ensure quantity is within valid range
    const clampedQuantity = Math.max(1, Math.min(1000, newQuantity))
    setQuantity(clampedQuantity)
  }

  const handleSuggestedQuantity = (suggestedQuantity) => {
    setQuantity(suggestedQuantity)
    setIsCustom(false)
  }

  const handleCustomInput = (e) => {
    const value = parseInt(e.target.value) || 1
    handleQuantityChange(value)
    setIsCustom(true)
  }

  const handleStart = () => {
    onQuantitySelected(quantity)
  }

  // Calculate estimated duration (8 seconds per dhikr)
  const estimatedMinutes = Math.ceil((quantity * 8) / 60)

  return (
    <div className="space-y-6">
      {/* Header with selected dhikr */}
      <div className="text-center">
        <button
          onClick={onBack}
          className="mb-4 text-sage-500 hover:text-sage-700 transition-colors"
        >
          ← Back to Dhikr Selection
        </button>
        
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg mb-6">
          <h2 className="text-xl font-semibold text-sage-800 mb-3">
            Selected Dhikr
          </h2>
          <div className="arabic-text text-3xl font-bold text-sage-800 mb-2">
            {selectedDhikr.arabic}
          </div>
          <div className="transliteration-text text-lg text-sage-700">
            {selectedDhikr.transliteration}
          </div>
        </div>

        <h2 className="text-2xl font-semibold text-sage-800 mb-2">
          Choose Quantity
        </h2>
        <p className="text-sage-600">
          How many times would you like to recite this dhikr?
        </p>
      </div>

      {/* Suggested Quantities */}
      <div className="space-y-3">
        <h3 className="text-lg font-medium text-sage-700 text-center mb-4">
          Suggested Amounts
        </h3>
        <div className="grid grid-cols-2 gap-3">
          {SUGGESTED_QUANTITIES.map((item) => (
            <button
              key={item.value}
              onClick={() => handleSuggestedQuantity(item.value)}
              className={`
                p-4 rounded-xl border-2 transition-all duration-300 touch-button
                ${quantity === item.value && !isCustom
                  ? 'border-primary-500 bg-primary-100 shadow-primary-200/50 scale-105'
                  : 'border-sage-200 bg-white/80 hover:bg-primary-50 hover:border-primary-300'
                }
              `}
            >
              <div className="text-2xl font-bold text-sage-800">
                {item.label}
              </div>
              <div className="text-xs text-sage-600 mt-1">
                {item.significance}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Custom Quantity Input */}
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
        <h3 className="text-lg font-medium text-sage-700 text-center mb-4">
          Custom Amount
        </h3>
        
        <div className="space-y-4">
          {/* Number Input */}
          <div className="relative">
            <input
              type="number"
              min="1"
              max="1000"
              value={quantity}
              onChange={handleCustomInput}
              className={`
                quantity-input
                ${isCustom ? 'border-primary-500 bg-primary-50' : ''}
              `}
              placeholder="Enter number (1-1000)"
            />
          </div>

          {/* Quantity Adjuster Buttons */}
          <div className="flex justify-center space-x-4">
            <button
              onClick={() => handleQuantityChange(quantity - 1)}
              disabled={quantity <= 1}
              className="w-12 h-12 rounded-full bg-sage-200 hover:bg-sage-300 disabled:opacity-50 disabled:cursor-not-allowed transition-colors touch-button flex items-center justify-center"
            >
              <span className="text-xl font-bold text-sage-700">-</span>
            </button>
            
            <div className="flex items-center px-4">
              <span className="text-3xl font-bold text-sage-800">
                {quantity}
              </span>
            </div>
            
            <button
              onClick={() => handleQuantityChange(quantity + 1)}
              disabled={quantity >= 1000}
              className="w-12 h-12 rounded-full bg-sage-200 hover:bg-sage-300 disabled:opacity-50 disabled:cursor-not-allowed transition-colors touch-button flex items-center justify-center"
            >
              <span className="text-xl font-bold text-sage-700">+</span>
            </button>
          </div>
        </div>
      </div>

      {/* Session Info */}
      <div className="bg-secondary-50 backdrop-blur-sm rounded-xl p-4 text-center">
        <div className="text-secondary-700 font-medium">
          Estimated Duration: {estimatedMinutes} minute{estimatedMinutes !== 1 ? 's' : ''}
        </div>
        <div className="text-secondary-600 text-sm mt-1">
          Based on 8-second breathing cycles
        </div>
      </div>

      {/* Start Button */}
      <button
        onClick={handleStart}
        className="w-full bg-gradient-to-r from-primary-500 to-secondary-500 text-white font-semibold py-4 px-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 touch-button hover:scale-105"
      >
        <div className="text-lg">
          Start Dhikr Session
        </div>
        <div className="text-sm opacity-90 mt-1">
          {quantity} × {selectedDhikr.transliteration}
        </div>
      </button>
    </div>
  )
}

export default QuantitySelector

