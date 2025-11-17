import React from 'react'

/**
 * Welcome Screen - First onboarding screen
 */
function Welcome({ onNext }) {
  return (
    <div className="onboarding-screen welcome-screen">
      <div className="onboarding-content">
        <div className="onboarding-icon">🎯</div>
        <h1 className="onboarding-title">Welcome to GoalPe</h1>
        <p className="onboarding-description">
          Your smart companion for micro-savings and achieving financial goals
        </p>
        
        <ul className="feature-list">
          <li>
            <span className="feature-icon">💰</span>
            <span>Save small amounts regularly</span>
          </li>
          <li>
            <span className="feature-icon">📊</span>
            <span>Track your progress visually</span>
          </li>
          <li>
            <span className="feature-icon">👥</span>
            <span>Join community savings groups</span>
          </li>
          <li>
            <span className="feature-icon">🎤</span>
            <span>Voice-enabled for easy control</span>
          </li>
        </ul>

        <button className="onboarding-btn primary" onClick={onNext}>
          Get Started →
        </button>
      </div>
    </div>
  )
}

export default Welcome
