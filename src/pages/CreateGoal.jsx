import React, { useState } from 'react'

/**
 * Create Goal page component with form for adding new savings goals
 * Allows users to set goal name, target amount, and frequency
 */
function CreateGoal({ onCreateGoal, onNavigate }) {
  const [goalName, setGoalName] = useState('')
  const [targetAmount, setTargetAmount] = useState('')
  const [frequency, setFrequency] = useState('weekly')
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault()
    
    // Basic validation
    if (!goalName.trim()) {
      alert('Please enter a goal name')
      return
    }
    
    const target = parseInt(targetAmount)
    if (!target || target <= 0) {
      alert('Please enter a valid target amount')
      return
    }

    setIsSubmitting(true)

    // Create goal object
    const newGoal = {
      name: goalName.trim(),
      target: target,
      frequency: frequency
    }

    // Call parent function to add goal
    onCreateGoal(newGoal)

    // Reset form (though we'll navigate away)
    setGoalName('')
    setTargetAmount('')
    setFrequency('weekly')
    setIsSubmitting(false)
  }

  return (
    <div className="create-goal-page">
      <div className="page-header">
        <button 
          className="back-btn"
          onClick={() => onNavigate('home')}
          aria-label="Go back to home"
        >
          ← Back
        </button>
        <h1 className="page-title">Create New Goal</h1>
      </div>

      <form className="goal-form" onSubmit={handleSubmit}>
        {/* Goal name input */}
        <div className="form-group">
          <label htmlFor="goal-name" className="form-label">
            Goal Name <span className="required">*</span>
          </label>
          <input
            id="goal-name"
            type="text"
            className="form-input"
            value={goalName}
            onChange={(e) => setGoalName(e.target.value)}
            placeholder="e.g., Emergency Fund, New Phone, Trip to Goa"
            required
            aria-describedby="goal-name-help"
          />
          <div id="goal-name-help" className="form-help">
            Give your goal a meaningful name to stay motivated
          </div>
        </div>

        {/* Target amount input */}
        <div className="form-group">
          <label htmlFor="target-amount" className="form-label">
            Target Amount (₹) <span className="required">*</span>
          </label>
          <input
            id="target-amount"
            type="number"
            className="form-input"
            value={targetAmount}
            onChange={(e) => setTargetAmount(e.target.value)}
            placeholder="1000"
            min="1"
            required
            aria-describedby="target-help"
          />
          <div id="target-help" className="form-help">
            How much money do you want to save for this goal?
          </div>
        </div>

        {/* Frequency select */}
        <div className="form-group">
          <label htmlFor="frequency" className="form-label">
            Savings Frequency
          </label>
          <select
            id="frequency"
            className="form-select"
            value={frequency}
            onChange={(e) => setFrequency(e.target.value)}
            aria-describedby="frequency-help"
          >
            <option value="daily">Daily</option>
            <option value="weekly">Weekly</option>
            <option value="monthly">Monthly</option>
          </select>
          <div id="frequency-help" className="form-help">
            How often do you plan to add money to this goal?
          </div>
        </div>

        {/* Goal preview */}
        {goalName && targetAmount && (
          <div className="goal-preview">
            <h3>Goal Preview</h3>
            <div className="preview-card">
              <div className="preview-name">{goalName}</div>
              <div className="preview-target">Target: ₹{targetAmount}</div>
              <div className="preview-frequency">Frequency: {frequency}</div>
            </div>
          </div>
        )}

        {/* Form actions */}
        <div className="form-actions">
          <button
            type="button"
            className="btn-secondary"
            onClick={() => onNavigate('home')}
            disabled={isSubmitting}
          >
            Cancel
          </button>
          
          <button
            type="submit"
            className="btn-primary"
            disabled={isSubmitting || !goalName.trim() || !targetAmount}
            aria-label="Create this savings goal"
          >
            {isSubmitting ? 'Creating...' : 'Create Goal'}
          </button>
        </div>
      </form>

      {/* Tips section */}
      <section className="tips-section">
        <h3>💡 Goal Setting Tips</h3>
        <ul className="tips-list">
          <li>Start with smaller, achievable targets to build momentum</li>
          <li>Be specific about what you're saving for</li>
          <li>Set a realistic timeline based on your income</li>
          <li>Consider breaking large goals into smaller milestones</li>
        </ul>
      </section>
    </div>
  )
}

export default CreateGoal