import React from 'react'
import Thermometer from '../components/Thermometer'
import GoalCard from '../components/GoalCard'
import DonutChart from '../components/DonutChart'
import BarChart from '../components/BarChart'
import { getWeeklySummary, formatInsightDisplay } from '../utils/insights'

/**
 * Home page component showing dashboard with balance, goals, and main thermometer
 * Displays savings overview and provides quick actions for goals
 */
function Home({ balance, goals, onSaveToGoal, onPayoutGoal, onNavigate, voiceOn }) {
  // Calculate total saved across all goals
  const totalSaved = goals.reduce((sum, goal) => sum + goal.saved, 0)
  
  // Generate insights (guarded - never throws)
  const insight = getWeeklySummary(goals)
  const insightText = formatInsightDisplay(insight)
  
  // Get first goal for main thermometer display
  const mainGoal = goals.length > 0 ? goals[0] : null

  return (
    <div className="home-page">
      {/* Balance and overview section */}
      <section className="balance-section" aria-labelledby="balance-heading">
        <h2 id="balance-heading" className="section-title">Your Balance</h2>
        
        <div className="balance-cards">
          <div className="balance-card current">
            <div className="balance-label">Current Balance</div>
            <div className="balance-amount">₹{balance}</div>
          </div>
          
          <div className="balance-card saved">
            <div className="balance-label">Total Saved</div>
            <div className="balance-amount">₹{totalSaved}</div>
          </div>
        </div>
      </section>

      {/* Main thermometer section for first goal */}
      {mainGoal && (
        <section className="thermometer-section" aria-labelledby="main-progress">
          <h2 id="main-progress" className="section-title">
            Main Goal Progress: {mainGoal.name}
          </h2>
          
          <div className="main-thermometer">
            <Thermometer 
              current={mainGoal.saved} 
              target={mainGoal.target}
              size="large"
            />
            <div className="thermometer-info">
              <p>₹{mainGoal.saved} of ₹{mainGoal.target} saved</p>
              <p>₹{mainGoal.target - mainGoal.saved} remaining</p>
            </div>
          </div>
        </section>
      )}

      {/* Charts section */}
      {mainGoal && (
        <section className="charts-section" aria-labelledby="charts-heading">
          <h2 id="charts-heading" className="section-title">Savings Analytics</h2>
          
          <div className="charts-grid">
            <DonutChart 
              saved={mainGoal.saved} 
              target={mainGoal.target}
              title={`${mainGoal.name} Progress`}
            />
            <BarChart 
              title="Weekly Savings Trend"
            />
          </div>

          {/* Insights display - shows personalized tip below charts */}
          {insight && (
            <div className="insights-banner" role="status" aria-live="polite">
              <span className="insights-icon">💡</span>
              <span className="insights-text">{insightText}</span>
            </div>
          )}
        </section>
      )}

      {/* Smart Suggestions section */}
      {goals.length > 0 && (
        <section className="suggestions-section" aria-labelledby="suggestions-heading">
          <h2 id="suggestions-heading" className="section-title">Smart Suggestions</h2>
          
          <div className="suggestions-grid">
            <div className="suggestion-card">
              <div className="suggestion-icon">🎯</div>
              <div className="suggestion-content">
                <h3 className="suggestion-title">Stay on Track</h3>
                <p className="suggestion-text">Save ₹10 today to maintain your savings momentum</p>
              </div>
            </div>

            <div className="suggestion-card">
              <div className="suggestion-icon">⚡</div>
              <div className="suggestion-content">
                <h3 className="suggestion-title">Boost Progress</h3>
                <p className="suggestion-text">Try adding ₹50 to finish your goal 3 days earlier</p>
              </div>
            </div>

            <div className="suggestion-card">
              <div className="suggestion-icon">💪</div>
              <div className="suggestion-content">
                <h3 className="suggestion-title">Daily Challenge</h3>
                <p className="suggestion-text">Save ₹20 daily this week for an extra ₹140 boost</p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Goals list section */}
      <section className="goals-section" aria-labelledby="goals-heading">
        <div className="section-header">
          <h2 id="goals-heading" className="section-title">Your Goals</h2>
          <button 
            className="create-goal-btn"
            onClick={() => onNavigate('create-goal')}
            aria-label="Create a new savings goal"
          >
            + New Goal
          </button>
        </div>

        {goals.length === 0 ? (
          <div className="empty-state">
            <p>No goals yet. Create your first savings goal to get started!</p>
            <button 
              className="btn-primary"
              onClick={() => onNavigate('create-goal')}
            >
              Create Your First Goal
            </button>
          </div>
        ) : (
          <div className="goals-grid">
            {goals.map(goal => (
              <GoalCard
                key={goal.id}
                goal={goal}
                onSave={() => onSaveToGoal(goal.id)}
                onPayout={() => onPayoutGoal(goal.id)}
                canSave={balance >= 20}
              />
            ))}
          </div>
        )}
      </section>

      {/* Quick actions section */}
      <section className="quick-actions" aria-labelledby="quick-actions-heading">
        <h3 id="quick-actions-heading" className="section-subtitle">Quick Actions</h3>
        
        <div className="action-buttons">
          <button 
            className="action-btn save"
            onClick={() => goals.length > 0 && onSaveToGoal(goals[0].id)}
            disabled={goals.length === 0 || balance < 20}
            aria-label="Save ₹20 to your main goal"
          >
            💰 Save ₹20 Now
          </button>
          
          <button 
            className="action-btn groups"
            onClick={() => onNavigate('groups')}
            aria-label="Join savings groups"
          >
            👥 Join Groups
          </button>
        </div>
      </section>
    </div>
  )
}

export default Home