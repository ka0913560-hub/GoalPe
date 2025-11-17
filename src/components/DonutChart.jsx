import React, { useEffect, useRef, useState } from 'react'
import { loadChart, resetChartCache } from '../utils/lazyChart'

/**
 * Donut Chart Component - Shows savings vs remaining for a goal
 * Uses lazyChart helper for safe Chart.js loading with fallback and retry
 */
function DonutChart({ saved, target, title = 'Goal Progress' }) {
  const canvasRef = useRef(null)
  const chartRef = useRef(null)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(true)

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
      const remaining = Math.max(target - saved, 0)
      const percentage = target > 0 ? ((saved / target) * 100).toFixed(1) : 0

      // Destroy previous chart instance
      if (chartRef.current) {
        chartRef.current.destroy()
      }

      // Create new chart with direct Chart constructor
      chartRef.current = new Chart(ctx, {
        type: 'doughnut',
        data: {
          labels: ['Saved', 'Remaining'],
          datasets: [{
            data: [saved, remaining],
            backgroundColor: [
              'rgba(16, 185, 129, 0.8)',
              'rgba(226, 232, 240, 0.6)'
            ],
            borderColor: [
              'rgba(16, 185, 129, 1)',
              'rgba(203, 213, 225, 1)'
            ],
            borderWidth: 2,
            hoverOffset: 6
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          cutout: '70%',
          plugins: {
            legend: {
              display: true,
              position: 'bottom',
              labels: {
                padding: 12,
                font: {
                  size: 12,
                  family: 'inherit'
                },
                color: getComputedStyle(document.documentElement)
                  .getPropertyValue('--text-primary').trim() || '#0f172a'
              }
            },
            tooltip: {
              callbacks: {
                label: function(context) {
                  return `${context.label}: ₹${context.parsed}`
                }
              }
            }
          },
          animation: {
            animateScale: true,
            animateRotate: true,
            duration: 800
          }
        },
        plugins: [{
          id: 'centerText',
          beforeDraw: (chart) => {
            const { ctx, chartArea: { width, height } } = chart
            ctx.save()
            
            const centerX = width / 2
            const centerY = height / 2
            
            ctx.font = 'bold 24px sans-serif'
            ctx.fillStyle = getComputedStyle(document.documentElement)
              .getPropertyValue('--text-primary').trim() || '#0f172a'
            ctx.textAlign = 'center'
            ctx.textBaseline = 'middle'
            ctx.fillText(`${percentage}%`, centerX, centerY - 10)
            
            ctx.font = '12px sans-serif'
            ctx.fillStyle = getComputedStyle(document.documentElement)
              .getPropertyValue('--text-secondary').trim() || '#6b7280'
            ctx.fillText('Complete', centerX, centerY + 15)
            
            ctx.restore()
          }
        }]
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
  }, [saved, target])

  const handleRetry = () => {
    resetChartCache()
    initChart()
  }

  if (error) {
    return (
      <div className="chart-container donut-chart chart-unavailable">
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
      <div className="chart-container donut-chart chart-placeholder">
        <h3 className="chart-title">{title}</h3>
        <div className="chart-loading-box">
          <div className="chart-spinner"></div>
          <p>Loading chart...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="chart-container donut-chart">
      <h3 className="chart-title">{title}</h3>
      <div className="chart-wrapper">
        <canvas ref={canvasRef}></canvas>
      </div>
    </div>
  )
}

export default DonutChart
