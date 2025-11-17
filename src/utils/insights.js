/**
 * Insights Engine - Computes weekly summary and actionable savings tips
 * 
 * Safe, guarded computation module that handles missing/invalid data gracefully.
 * Never throws errors - returns fallback data if computation fails.
 */

/**
 * Get weekly savings summary and personalized tip
 * @param {Array} goals - User's savings goals array
 * @param {Array} transactions - Recent transaction history (optional, for future use)
 * @returns {Object} { weekTotal, topTip, confidence }
 */
export function getWeeklySummary(goals = [], transactions = []) {
  try {
    // Guard: validate input
    if (!Array.isArray(goals)) {
      console.warn('[Insights] Invalid goals array, using fallback')
      return getFallbackInsight()
    }

    // Calculate total saved across all goals
    const totalSaved = goals.reduce((sum, goal) => {
      const saved = typeof goal?.saved === 'number' ? goal.saved : 0
      return sum + saved
    }, 0)

    // Calculate total target
    const totalTarget = goals.reduce((sum, goal) => {
      const target = typeof goal?.target === 'number' ? goal.target : 0
      return sum + target
    }, 0)

    // Calculate completion percentage
    const completionRate = totalTarget > 0 
      ? Math.round((totalSaved / totalTarget) * 100) 
      : 0

    // Mock weekly total (in production, this would analyze transaction dates)
    // For now, estimate based on goals count and recent activity
    const weekTotal = Math.min(totalSaved, estimateWeeklyActivity(goals))

    // Generate personalized tip based on user's situation
    const topTip = generateTip(goals, completionRate, totalSaved, totalTarget)

    // Confidence level (how reliable this insight is)
    const confidence = goals.length > 0 ? 'high' : 'low'

    return {
      weekTotal,
      topTip,
      confidence,
      metadata: {
        totalSaved,
        totalTarget,
        completionRate,
        goalsCount: goals.length
      }
    }
  } catch (error) {
    console.error('[Insights] Computation error:', error)
    return getFallbackInsight()
  }
}

/**
 * Estimate weekly savings activity
 * @private
 */
function estimateWeeklyActivity(goals) {
  if (!goals || goals.length === 0) return 0
  
  // Simple heuristic: assume recent activity is ~10% of total saved
  const totalSaved = goals.reduce((sum, g) => sum + (g.saved || 0), 0)
  return Math.round(totalSaved * 0.1)
}

/**
 * Generate contextual savings tip based on user data
 * @private
 */
function generateTip(goals, completionRate, totalSaved, totalTarget) {
  // No goals scenario
  if (!goals || goals.length === 0) {
    return "Create your first savings goal to start building wealth! 🎯"
  }

  // Just started - low savings
  if (totalSaved < 100) {
    return "Start small! Even ₹20 daily adds up to ₹600 monthly. 💪"
  }

  // Low completion rate
  if (completionRate < 25) {
    return "You're off to a great start! Try saving ₹50 this week to boost progress. 🚀"
  }

  // Medium completion rate
  if (completionRate < 50) {
    return "You're doing well! Consistent ₹20 daily saves can help reach goals faster. ⭐"
  }

  // High completion rate
  if (completionRate < 75) {
    return "Awesome progress! You're over halfway there. Keep the momentum! 🔥"
  }

  // Very high completion rate
  if (completionRate < 100) {
    return "Almost there! Just ₹" + (totalTarget - totalSaved) + " more to hit your goals! 🎉"
  }

  // All goals completed
  return "Amazing! All goals reached! Time to set new ambitious targets. 🏆"
}

/**
 * Fallback insight when computation fails or data is missing
 * @private
 */
function getFallbackInsight() {
  return {
    weekTotal: 0,
    topTip: "Create savings goals to unlock personalized insights! 💡",
    confidence: 'low',
    metadata: {
      totalSaved: 0,
      totalTarget: 0,
      completionRate: 0,
      goalsCount: 0
    }
  }
}

/**
 * Format insight for display (optional helper)
 * @param {Object} insight - Result from getWeeklySummary
 * @returns {string} Formatted display string
 */
export function formatInsightDisplay(insight) {
  if (!insight || insight.confidence === 'low') {
    return insight?.topTip || 'No insights available'
  }

  const { weekTotal, topTip } = insight
  
  if (weekTotal > 0) {
    return `This week: ₹${weekTotal} saved. ${topTip}`
  }

  return topTip
}
