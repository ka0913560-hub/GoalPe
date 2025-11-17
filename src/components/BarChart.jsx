import React, { useEffect, useRef, useState } from 'react'
import { loadChart, resetChartCache } from '../utils/lazyChart'

/**
 * Bar Chart Component - Shows weekly savings trend
 * Uses lazyChart helper for safe Chart.js loading with fallback and retry
 */
function BarChart({ savingsData = [], title = 'Weekly Savings' }) {
  const canvasRef = useRef(null)
  const chartRef = useRef(null)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(true)

  // Generate mock data if not provided
  const defaultData = [
    { day: 'Mon', amount: 20 },
    { day: 'Tue', amount: 40 },
    { day: 'Wed', amount: 20 },
    { day: 'Thu', amount: 0 },
    { day: 'Fri', amount: 60 },
    { day: 'Sat', amount: 20 },
    { day: 'Sun', amount: 40 }
  ]

  const data = savingsData.length > 0 ? savingsData : defaultData

  const initChart = async () => {
    if (!canvasRef.current) return

    setLoading(true)
    setError(null)

    try {
      // Load Chart.js via safe lazy loader
      const { Chart, isStub, errorMessage } = await loadChart()
      
      // If Chart.js failed to load, show error
      if (isStub) {
        setError(errorMessage || 'Chart library unavailable')
        setLoading(false)
        return
      }

      const ctx = canvasRef.current.getContext('2d')

      // Destroy previous chart instance
      if (chartRef.current) {
        chartRef.current.destroy()
      }

      // Create new chart with direct Chart constructor
      chartRef.current = new Chart(ctx, {
        type: 'bar',
        data: {
          labels: data.map(d => d.day),
          datasets: [{
            label: 'Savings (₹)',
            data: data.map(d => d.amount),
            backgroundColor: 'rgba(59, 130, 246, 0.6)',
            borderColor: 'rgba(59, 130, 246, 1)',
            borderWidth: 2,
            borderRadius: 6,
            hoverBackgroundColor: 'rgba(37, 99, 235, 0.8)'
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          scales: {
            y: {
              beginAtZero: true,
              ticks: {
                callback: function(value) {
                  return '₹' + value
                },
                color: getComputedStyle(document.documentElement)
                  .getPropertyValue('--text-secondary').trim() || '#6b7280',
                font: {
                  size: 11
                }
              },
              grid: {
                color: getComputedStyle(document.documentElement)
                  .getPropertyValue('--border').trim() || '#e2e8f0'
              }
            },
            x: {
              ticks: {
                color: getComputedStyle(document.documentElement)
                  .getPropertyValue('--text-secondary').trim() || '#6b7280',
                font: {
                  size: 11
                }
              },
              grid: {
                display: false
              }
            }
          },
          plugins: {
            legend: {
              display: false
            },
            tooltip: {
              callbacks: {
                label: function(context) {
                  return `Saved: ₹${context.parsed.y}`
                }
              },
              backgroundColor: 'rgba(15, 23, 42, 0.9)',
              padding: 10,
              cornerRadius: 6
            }
          },
          animation: {
            duration: 800,
            easing: 'easeInOutQuart'
          }
        }
      })

      setLoading(false)
    } catch (err) {
      console.error('Failed to render Chart.js:', err)
      setError(err.message || 'Chart rendering failed')
      setLoading(false)
    }
  }

  useEffect(() => {
    initChart()

    return () => {
      if (chartRef.current) {
        chartRef.current.destroy()
      }
    }
  }, [data])

  const handleRetry = () => {
    resetChartCache()
    initChart()
  }

  if (error) {
    return (
      <div className="chart-container bar-chart chart-unavailable">
        <h3 className="chart-title">{title}</h3>
        <div className="chart-error-box">
          <p className="chart-error-message">📊 {error}</p>
          <button className="chart-retry-btn" onClick={handleRetry}>
            🔄 Retry
          </button>
        </div>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="chart-container bar-chart chart-placeholder">
        <h3 className="chart-title">{title}</h3>
        <div className="chart-loading-box">
          <div className="chart-spinner"></div>
          <p>Loading chart...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="chart-container bar-chart">
      <h3 className="chart-title">{title}</h3>
      <div className="chart-wrapper">
        <canvas ref={canvasRef}></canvas>
      </div>
    </div>
  )
}

export default BarChart
