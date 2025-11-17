import React from 'react'

/**
 * Thermometer component for visualizing progress towards a goal
 * Shows a visual progress bar with percentage and amount labels
 */
function Thermometer({ current, target, size = 'medium' }) {
  // Calculate progress percentage (0-100)
  const percentage = target > 0 ? Math.min((current / target) * 100, 100) : 0
  
  // Determine thermometer classes based on size
  const sizeClass = `thermometer-${size}`
  
  // Determine color based on progress
  const getProgressColor = (percentage) => {
    if (percentage < 30) return 'low'
    if (percentage < 70) return 'medium' 
    if (percentage < 100) return 'high'
    return 'complete'
  }

  const progressColor = getProgressColor(percentage)

  return (
    <div className={`thermometer ${sizeClass}`}>
      {/* Thermometer container */}
      <div className="thermometer-container" role="progressbar" aria-valuenow={current} aria-valuemin="0" aria-valuemax={target} aria-label={`Progress: ${current} of ${target} rupees saved`}>
        {/* Background track */}
        <div className="thermometer-track">
          {/* Progress fill */}
          <div 
            className={`thermometer-fill ${progressColor}`}
            style={{ 
              height: `${percentage}%`,
              transition: 'height 0.3s ease-in-out'
            }}
          >
            {/* Optional progress indicator bulb */}
            {percentage > 0 && (
              <div className="thermometer-bulb"></div>
            )}
          </div>
        </div>
        
        {/* Scale markers for large thermometers */}
        {size === 'large' && (
          <div className="thermometer-scale">
            <div className="scale-mark" style={{ bottom: '0%' }}>
              <span className="scale-label">₹0</span>
            </div>
            <div className="scale-mark" style={{ bottom: '25%' }}>
              <span className="scale-label">₹{Math.round(target * 0.25)}</span>
            </div>
            <div className="scale-mark" style={{ bottom: '50%' }}>
              <span className="scale-label">₹{Math.round(target * 0.5)}</span>
            </div>
            <div className="scale-mark" style={{ bottom: '75%' }}>
              <span className="scale-label">₹{Math.round(target * 0.75)}</span>
            </div>
            <div className="scale-mark" style={{ bottom: '100%' }}>
              <span className="scale-label">₹{target}</span>
            </div>
          </div>
        )}
      </div>

      {/* Progress information */}
      <div className="thermometer-info">
        <div className="progress-percentage">
          {percentage.toFixed(1)}%
        </div>
        
        <div className="progress-amounts">
          <span className="current-amount">₹{current}</span>
          <span className="target-amount">/ ₹{target}</span>
        </div>

        {/* Progress status message */}
        <div className="progress-status">
          {percentage === 0 && <span className="status-text">Get started!</span>}
          {percentage > 0 && percentage < 25 && <span className="status-text">Just beginning</span>}
          {percentage >= 25 && percentage < 50 && <span className="status-text">Making progress</span>}
          {percentage >= 50 && percentage < 75 && <span className="status-text">Halfway there!</span>}
          {percentage >= 75 && percentage < 100 && <span className="status-text">Almost done!</span>}
          {percentage >= 100 && <span className="status-text">Goal achieved! 🎉</span>}
        </div>

        {/* Remaining amount */}
        {percentage < 100 && (
          <div className="remaining-amount">
            ₹{target - current} to go
          </div>
        )}
      </div>
    </div>
  )
}

export default Thermometer