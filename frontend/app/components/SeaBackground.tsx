'use client'

export default function SeaBackground() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Animated Waves */}
      <div className="absolute bottom-0 left-0 right-0 h-64 opacity-20">
        <svg className="w-full h-full" viewBox="0 0 1200 200" preserveAspectRatio="none">
          <defs>
            <linearGradient id="waveGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.1" />
            </linearGradient>
          </defs>
          <path
            d="M0,100 Q300,50 600,100 T1200,100 L1200,200 L0,200 Z"
            fill="url(#waveGradient)"
            className="animate-wave"
          >
            <animate
              attributeName="d"
              dur="8s"
              repeatCount="indefinite"
              values="M0,100 Q300,50 600,100 T1200,100 L1200,200 L0,200 Z;M0,100 Q300,150 600,100 T1200,100 L1200,200 L0,200 Z;M0,100 Q300,50 600,100 T1200,100 L1200,200 L0,200 Z"
            />
          </path>
        </svg>
      </div>
      
      {/* Floating Bubbles */}
      {[...Array(6)].map((_, i) => (
        <div
          key={i}
          className="absolute rounded-full bg-blue-200 dark:bg-blue-800 opacity-20 animate-bubble"
          style={{
            left: `${10 + i * 15}%`,
            bottom: '-50px',
            width: `${20 + i * 5}px`,
            height: `${20 + i * 5}px`,
            animationDelay: `${i * 1.5}s`,
            animationDuration: `${8 + i * 2}s`,
          }}
        />
      ))}
    </div>
  )
}
