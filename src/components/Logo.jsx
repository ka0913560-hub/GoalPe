import React from 'react'

/**
 * GoalPe Logo Component - SVG fintech style logo
 * Gradient blue/green minimal design
 */
function Logo({ size = 32 }) {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 48 48" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      aria-label="GoalPe Logo"
    >
      <defs>
        <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#2563eb" />
          <stop offset="50%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#10b981" />
        </linearGradient>
      </defs>
      
      {/* Outer circle */}
      <circle cx="24" cy="24" r="22" fill="url(#logoGradient)" opacity="0.1" />
      
      {/* Target rings */}
      <circle cx="24" cy="24" r="18" stroke="url(#logoGradient)" strokeWidth="2" fill="none" />
      <circle cx="24" cy="24" r="12" stroke="url(#logoGradient)" strokeWidth="2" fill="none" />
      
      {/* Center rupee symbol */}
      <path 
        d="M20 16 L28 16 M20 20 L28 20 M22 16 L22 28 M22 24 L28 28" 
        stroke="url(#logoGradient)" 
        strokeWidth="2.5" 
        strokeLinecap="round" 
        strokeLinejoin="round"
      />
      
      {/* Arrow pointing up (growth) */}
      <path 
        d="M24 32 L24 36 M21 33 L24 30 L27 33" 
        stroke="#10b981" 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default Logo
