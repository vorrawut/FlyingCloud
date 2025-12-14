'use client'

import { useState, useEffect } from 'react'

export default function CapybaraMascot() {
  const [isWaving, setIsWaving] = useState(false)
  const [messages] = useState([
    "Ahoy! Let's find the best rates! 🚢",
    "Ready to sail? Compare rates now! ⚓",
    "Captain Capybara here to help! 🧢",
    "Let's navigate the shipping seas! 🌊",
    "Best prices ahead, matey! 💰",
  ])
  const [currentMessage, setCurrentMessage] = useState(0)

  useEffect(() => {
    if (isWaving) {
      const interval = setInterval(() => {
        setCurrentMessage((prev) => (prev + 1) % messages.length)
      }, 2000)
      return () => clearInterval(interval)
    }
  }, [isWaving, messages.length])

  return (
    <div 
      className="relative cursor-pointer animate-float"
      onMouseEnter={() => setIsWaving(true)}
      onMouseLeave={() => setIsWaving(false)}
      onClick={() => setIsWaving(true)}
    >
      {/* Capybara SVG - Kawaii Style */}
      <svg
        width="140"
        height="140"
        viewBox="0 0 140 140"
        className="drop-shadow-2xl"
      >
        {/* Cloud below (flying cloud) - Bigger */}
        <ellipse cx="70" cy="115" rx="25" ry="10" fill="#E0F2FE" opacity="0.9" />
        <ellipse cx="55" cy="112" rx="15" ry="8" fill="#E0F2FE" opacity="0.9" />
        <ellipse cx="85" cy="112" rx="15" ry="8" fill="#E0F2FE" opacity="0.9" />
        <ellipse cx="45" cy="115" rx="10" ry="6" fill="#E0F2FE" opacity="0.7" />
        <ellipse cx="95" cy="115" rx="10" ry="6" fill="#E0F2FE" opacity="0.7" />
        
        {/* Body - Rounded and cute */}
        <ellipse cx="70" cy="85" rx="38" ry="28" fill="#8B6F47" />
        <ellipse cx="70" cy="82" rx="35" ry="25" fill="#A0826D" />
        
        {/* Belly highlight */}
        <ellipse cx="70" cy="85" rx="20" ry="15" fill="#B89A7A" opacity="0.5" />
        
        {/* Head - Bigger and cuter */}
        <ellipse cx="70" cy="55" rx="32" ry="35" fill="#A0826D" />
        <ellipse cx="70" cy="52" rx="30" ry="32" fill="#B89A7A" />
        
        {/* Ears - Fluffy */}
        <ellipse cx="50" cy="45" rx="10" ry="12" fill="#6B5B47" />
        <ellipse cx="90" cy="45" rx="10" ry="12" fill="#6B5B47" />
        <ellipse cx="50" cy="45" rx="6" ry="8" fill="#8B6F47" />
        <ellipse cx="90" cy="45" rx="6" ry="8" fill="#8B6F47" />
        
        {/* Eyes - Big and kawaii */}
        <circle cx="60" cy="55" r="6" fill="#000" />
        <circle cx="80" cy="55" r="6" fill="#000" />
        <circle cx="61" cy="54" r="2.5" fill="#fff" />
        <circle cx="81" cy="54" r="2.5" fill="#fff" />
        {/* Sparkle */}
        <circle cx="58" cy="52" r="1" fill="#fff" />
        <circle cx="82" cy="52" r="1" fill="#fff" />
        
        {/* Blush */}
        <ellipse cx="50" cy="62" rx="4" ry="3" fill="#FFB6C1" opacity="0.6" />
        <ellipse cx="90" cy="62" rx="4" ry="3" fill="#FFB6C1" opacity="0.6" />
        
        {/* Nose - Cute */}
        <ellipse cx="70" cy="63" rx="5" ry="4" fill="#6B5B47" />
        
        {/* Mouth - Smiling */}
        <path
          d="M 63 68 Q 70 72 77 68"
          stroke="#6B5B47"
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
        />
        
        {/* Captain Hat - Nautical */}
        <path
          d="M 45 50 L 70 38 L 95 50 L 88 58 L 52 58 Z"
          fill="#1E3A8A"
        />
        <path
          d="M 52 58 L 88 58 L 85 62 L 55 62 Z"
          fill="#1E40AF"
        />
        <circle cx="70" cy="42" r="4" fill="#FCD34D" />
        {/* Hat badge */}
        <circle cx="70" cy="42" r="2" fill="#FFD700" />
        
        {/* Waving Arm - Animated */}
        <g transform={isWaving ? 'rotate(-25 55 85)' : 'rotate(0 55 85)'} className="transition-transform duration-300">
          <ellipse cx="55" cy="85" rx="8" ry="18" fill="#A0826D" />
          <ellipse cx="55" cy="85" rx="6" ry="15" fill="#B89A7A" />
        </g>
        
        {/* Other Arm */}
        <ellipse cx="85" cy="85" rx="8" ry="18" fill="#A0826D" />
        <ellipse cx="85" cy="85" rx="6" ry="15" fill="#B89A7A" />
        
        {/* Feet */}
        <ellipse cx="60" cy="108" rx="6" ry="4" fill="#6B5B47" />
        <ellipse cx="80" cy="108" rx="6" ry="4" fill="#6B5B47" />
      </svg>
      
      {/* Speech bubble - Animated */}
      {isWaving && (
        <div className="absolute -top-20 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="bg-white dark:bg-cloud-800 rounded-3xl px-5 py-3 shadow-2xl border-2 border-blue-400 dark:border-blue-600">
            <p className="text-sm font-bold text-blue-600 dark:text-blue-400 flex items-center gap-2">
              <span className="text-lg">{messages[currentMessage].split(' ')[0] === 'Ahoy!' ? '🚢' : messages[currentMessage].includes('sail') ? '⚓' : messages[currentMessage].includes('Captain') ? '🧢' : messages[currentMessage].includes('navigate') ? '🌊' : '💰'}</span>
              {messages[currentMessage]}
            </p>
            <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2 rotate-45 w-4 h-4 bg-white dark:bg-cloud-800 border-r-2 border-b-2 border-blue-400 dark:border-blue-600"></div>
          </div>
        </div>
      )}
    </div>
  )
}
