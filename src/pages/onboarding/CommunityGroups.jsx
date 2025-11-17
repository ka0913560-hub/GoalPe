import React from 'react'

/**
 * Community Groups Screen - Third onboarding screen
 */
function CommunityGroups({ onFinish, onBack }) {
  return (
    <div className="onboarding-screen community-screen">
      <div className="onboarding-content">
        <div className="onboarding-icon">👥</div>
        <h1 className="onboarding-title">Community Groups</h1>
        <p className="onboarding-description">
          Save together with friends and like-minded savers
        </p>
        
        <div className="community-benefits">
          <div className="benefit-item">
            <div className="benefit-number">1</div>
            <div className="benefit-text">
              <h4>Join Groups</h4>
              <p>Find groups that match your savings goals</p>
            </div>
          </div>
          
          <div className="benefit-item">
            <div className="benefit-number">2</div>
            <div className="benefit-text">
              <h4>Stay Motivated</h4>
              <p>See progress and compete with others</p>
            </div>
          </div>
          
          <div className="benefit-item">
            <div className="benefit-number">3</div>
            <div className="benefit-text">
              <h4>Achieve Together</h4>
              <p>Celebrate milestones as a community</p>
            </div>
          </div>
        </div>

        <div className="onboarding-final">
          <p className="ready-text">Ready to start your savings journey?</p>
          
          <div className="onboarding-actions">
            <button className="onboarding-btn secondary" onClick={onBack}>
              ← Back
            </button>
            <button className="onboarding-btn primary large" onClick={onFinish}>
              Start Saving Now! 🚀
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CommunityGroups
