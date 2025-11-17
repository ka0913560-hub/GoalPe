import React, { useState } from 'react'
import { speak } from '../utils/voice'

/**
 * Groups page component showing mocked savings groups
 * Displays group challenges, progress, and social features (no backend)
 */
function Groups({ onNavigate, voiceOn }) {
  const [userContributions, setUserContributions] = useState({})

  // Mock groups data
  const mockGroups = [
    {
      id: 1,
      name: 'Festival Savings Circle',
      members: 12,
      target: 5000,
      saved: 3200,
      userSaved: userContributions[1] || 0,
      description: 'Save together for upcoming festivals',
      category: 'Festival',
      joinedAt: null
    },
    {
      id: 2,
      name: 'Emergency Fund Buddies',
      members: 8,
      target: 10000,
      saved: 6800,
      userSaved: userContributions[2] || 0,
      description: 'Build emergency funds as a group',
      category: 'Emergency',
      joinedAt: '2024-01-15'
    },
    {
      id: 3,
      name: 'Tech Gadgets Squad',
      members: 15,
      target: 8000,
      saved: 4200,
      userSaved: userContributions[3] || 0,
      description: 'Save for the latest gadgets together',
      category: 'Shopping',
      joinedAt: null
    }
  ]

  // Calculate progress percentage
  const getProgressPercentage = (saved, target) => {
    return Math.min((saved / target) * 100, 100)
  }

  // Handle joining a group (mock)
  const handleJoinGroup = (groupId) => {
    if (voiceOn) {
      const group = mockGroups.find(g => g.id === groupId)
      speak(`Aapne ${group.name} group join kiya`)
    }
    
    // In real app, this would make an API call
    alert('Successfully joined the group! (This is a demo)')
  }

  // Handle contributing to group (mock)
  const handleContribute = (groupId, amount = 20) => {
    setUserContributions(prev => ({
      ...prev,
      [groupId]: (prev[groupId] || 0) + amount
    }))

    if (voiceOn) {
      const group = mockGroups.find(g => g.id === groupId)
      speak(`${amount} rupaye contribute kiye ${group.name} mein`)
    }
  }

  return (
    <div className="groups-page">
      <div className="page-header">
        <button 
          className="back-btn"
          onClick={() => onNavigate('home')}
          aria-label="Go back to home"
        >
          ← Back
        </button>
        <h1 className="page-title">Savings Groups</h1>
      </div>

      {/* Groups overview */}
      <section className="groups-overview">
        <div className="overview-cards">
          <div className="overview-card">
            <div className="card-icon">👥</div>
            <div className="card-content">
              <div className="card-number">{mockGroups.length}</div>
              <div className="card-label">Available Groups</div>
            </div>
          </div>
          
          <div className="overview-card">
            <div className="card-icon">✅</div>
            <div className="card-content">
              <div className="card-number">
                {mockGroups.filter(g => g.joinedAt).length}
              </div>
              <div className="card-label">Joined Groups</div>
            </div>
          </div>
          
          <div className="overview-card">
            <div className="card-icon">💰</div>
            <div className="card-content">
              <div className="card-number">
                ₹{Object.values(userContributions).reduce((sum, val) => sum + val, 0)}
              </div>
              <div className="card-label">Total Contributed</div>
            </div>
          </div>
        </div>
      </section>

      {/* My Groups section */}
      <section className="my-groups-section">
        <h2 className="section-title">My Groups</h2>
        
        {mockGroups.filter(group => group.joinedAt).length === 0 ? (
          <div className="empty-state">
            <p>You haven't joined any groups yet. Browse groups below to get started!</p>
          </div>
        ) : (
          <div className="groups-grid">
            {mockGroups.filter(group => group.joinedAt).map(group => (
              <GroupCard 
                key={group.id} 
                group={group} 
                isJoined={true}
                userContribution={userContributions[group.id] || 0}
                onContribute={handleContribute}
              />
            ))}
          </div>
        )}
      </section>

      {/* Available Groups section */}
      <section className="available-groups-section">
        <h2 className="section-title">Available Groups</h2>
        
        <div className="groups-grid">
          {mockGroups.map(group => (
            <GroupCard 
              key={group.id} 
              group={group} 
              isJoined={!!group.joinedAt}
              userContribution={userContributions[group.id] || 0}
              onJoin={handleJoinGroup}
              onContribute={handleContribute}
            />
          ))}
        </div>
      </section>

      {/* Create group section */}
      <section className="create-group-section">
        <div className="create-group-card">
          <h3>Start Your Own Group</h3>
          <p>Create a savings group with friends or like-minded savers</p>
          <button 
            className="btn-primary"
            onClick={() => alert('Create Group feature coming soon! (This is a demo)')}
            aria-label="Create a new savings group"
          >
            + Create Group
          </button>
        </div>
      </section>
    </div>
  )
}

/**
 * Individual group card component
 */
function GroupCard({ group, isJoined, userContribution, onJoin, onContribute }) {
  const progressPercentage = Math.min((group.saved / group.target) * 100, 100)

  return (
    <div className={`group-card ${isJoined ? 'joined' : ''}`}>
      <div className="group-header">
        <div className="group-category">{group.category}</div>
        {isJoined && <div className="joined-badge">Joined</div>}
      </div>

      <h3 className="group-name">{group.name}</h3>
      <p className="group-description">{group.description}</p>

      <div className="group-stats">
        <div className="stat">
          <span className="stat-label">Members</span>
          <span className="stat-value">{group.members}</span>
        </div>
        <div className="stat">
          <span className="stat-label">Target</span>
          <span className="stat-value">₹{group.target}</span>
        </div>
      </div>

      {/* Progress ring/bar */}
      <div className="progress-section">
        <div className="progress-info">
          <span>₹{group.saved} saved</span>
          <span>{progressPercentage.toFixed(1)}%</span>
        </div>
        <div className="progress-bar">
          <div 
            className="progress-fill" 
            style={{ width: `${progressPercentage}%` }}
          ></div>
        </div>
      </div>

      {userContribution > 0 && (
        <div className="user-contribution">
          Your contribution: ₹{userContribution}
        </div>
      )}

      <div className="group-actions">
        {!isJoined ? (
          <button 
            className="btn-primary"
            onClick={() => onJoin(group.id)}
            aria-label={`Join ${group.name} group`}
          >
            Join Group
          </button>
        ) : (
          <button 
            className="btn-secondary"
            onClick={() => onContribute(group.id)}
            aria-label={`Contribute ₹20 to ${group.name}`}
          >
            Contribute ₹20
          </button>
        )}
      </div>
    </div>
  )
}

export default Groups