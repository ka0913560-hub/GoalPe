import React from 'react'

/**
 * Smart Micro-Savings Screen - Second onboarding screen
 */
function SmartSavings({ onNext, onBack }) {
  return (
    <div className="onboarding-screen savings-screen">
      <div className="onboarding-content">
        <div className="onboarding-icon">💡</div>
        <h1 className="onboarding-title">Smart Micro-Savings</h1>
        <p className="onboarding-description">
          Save intelligently with our automated micro-savings features
        </p>
        
        <div className="info-cards">
          <div className="info-card">
            <div className="info-icon">🎯</div>
            <h3>Set Goals</h3>
            <p>Create specific savings targets for anything you want</p>
          </div>
          
          <div className="info-card">
            <div className="info-icon">📈</div>
            <h3>Track Progress</h3>
            <p>Visualize your journey with thermometers and charts</p>
          </div>
          
          <div className="info-card">
            <div className="info-icon">⚡</div>
            <h3>Quick Actions</h3>
            <p>Save money in seconds with one-tap buttons</p>
          </div>
        </div>

        <div className="onboarding-actions">
          <button className="onboarding-btn secondary" onClick={onBack}>
            ← Back
          </button>
          <button className="onboarding-btn primary" onClick={onNext}>
            Next →
          </button>
        </div>
      </div>
    </div>
  )
}

export default SmartSavings
