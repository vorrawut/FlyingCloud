'use client'

export default function FloatingElements() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Floating clouds */}
      {[...Array(4)].map((_, i) => (
        <div
          key={`cloud-${i}`}
          className="absolute text-blue-200 dark:text-blue-800 opacity-30 animate-float"
          style={{
            left: `${20 + i * 25}%`,
            top: `${10 + (i % 2) * 20}%`,
            fontSize: `${40 + i * 10}px`,
            animationDelay: `${i * 2}s`,
            animationDuration: `${6 + i * 2}s`,
          }}
        >
          ☁️
        </div>
      ))}
      
      {/* Floating ships */}
      {[...Array(2)].map((_, i) => (
        <div
          key={`ship-${i}`}
          className="absolute text-blue-300 dark:text-blue-700 opacity-20 animate-float"
          style={{
            right: `${10 + i * 15}%`,
            bottom: `${20 + i * 10}%`,
            fontSize: '30px',
            animationDelay: `${i * 3}s`,
            animationDuration: '8s',
          }}
        >
          🚢
        </div>
      ))}
    </div>
  )
}
