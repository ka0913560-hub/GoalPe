import React from 'react'
import Thermometer from './Thermometer'

/**
 * GoalCard component for displaying individual savings goals
 * Shows goal details, progress, and action buttons
 */
function GoalCard({ goal, onSave, onPayout, canSave = true }) {
  const { id, name, target, saved } = goal
  
  // Calculate progress percentage
  const progressPercentage = target > 0 ? (saved / target) * 100 : 0
  const isComplete = progressPercentage >= 100
  const remaining = Math.max(target - saved, 0)

  return (
    <div className={`goal-card ${isComplete ? 'complete' : ''}`} role="article" aria-labelledby={`goal-${id}-name`}>
      {/* Goal header */}
      <div className="goal-header">
        <h3 id={`goal-${id}-name`} className="goal-name">{name}</h3>
        {isComplete && <div className="complete-badge">✅ Complete</div>}
      </div>

      {/* Goal progress section */}
      <div className="goal-progress">
        <Thermometer 
          current={saved} 
          target={target}
          size="small"
        />
      </div>

      {/* Goal details */}
      <div className="goal-details">
        <div className="goal-amounts">
          <div className="saved-amount">
            <span className="amount-label">Saved</span>
            <span className="amount-value">₹{saved}</span>
          </div>
          <div className="target-amount">
            <span className="amount-label">Target</span>
            <span className="amount-value">₹{target}</span>
          </div>
        </div>

        {/* Progress bar (alternative compact view) */}
        <div className="progress-bar-compact">
          <div className="progress-track">
            <div 
              className="progress-fill"
              style={{ width: `${Math.min(progressPercentage, 100)}%` }}
            ></div>
          </div>
          <div className="progress-text">
            {progressPercentage.toFixed(1)}% • ₹{remaining} remaining
          </div>
        </div>
      </div>

      {/* Action buttons */}
      <div className="goal-actions">
        <button 
          className="action-btn save-btn"
          onClick={onSave}
          disabled={!canSave}
          aria-label={`Save ₹20 to ${name}`}
          title={!canSave ? 'Insufficient balance' : 'Save ₹20 to this goal'}
        >
          +Save ₹20
        </button>

        <button 
          className="action-btn payout-btn"
          onClick={onPayout}
          disabled={saved === 0}
          aria-label={`Payout from ${name}`}
          title={saved === 0 ? 'No money to payout' : 'Withdraw saved money'}
        >
          Payout
        </button>
      </div>

      {/* Goal status information */}
      <div className="goal-status">
        {saved === 0 && (
          <p className="status-message">Start saving to see your progress!</p>
        )}
        
        {saved > 0 && !isComplete && (
          <p className="status-message">
            Great progress! ₹{remaining} more to reach your goal.
          </p>
        )}
        
        {isComplete && (
          <p className="status-message success">
            🎉 Congratulations! You've reached your goal!
          </p>
        )}
      </div>

      {/* Quick stats */}
      <div className="goal-stats">
        {target > 0 && (
          <>
            <div className="stat-item">
              <span className="stat-icon">📊</span>
              <span className="stat-text">
                {Math.round((saved / target) * 100)}% complete
              </span>
            </div>
            
            {!isComplete && (
              <div className="stat-item">
                <span className="stat-icon">💰</span>
                <span className="stat-text">
                  {Math.ceil(remaining / 20)} more saves needed
                </span>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}

export default GoalCard