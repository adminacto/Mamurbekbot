"use client"

import { useEffect, useState } from "react"

interface SplashScreenProps {
  onComplete: () => void
}

export function SplashScreen({ onComplete }: SplashScreenProps) {
  const [isExiting, setIsExiting] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsExiting(true)
      setTimeout(onComplete, 500)
    }, 1000)

    return () => clearTimeout(timer)
  }, [onComplete])

  return (
    <div
      className={`fixed inset-0 z-[9999] flex items-center justify-center bg-gradient-to-br from-blue-900 via-purple-900 to-blue-950 ${
        isExiting ? "animate-fade-out-scale" : "animate-fade-in-scale"
      }`}
    >
      {/* Background animated orbs */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-600/20 rounded-full mix-blend-multiply filter blur-3xl animate-float"></div>
        <div
          className="absolute bottom-20 right-10 w-72 h-72 bg-blue-600/20 rounded-full mix-blend-multiply filter blur-3xl animate-float"
          style={{ animationDelay: "2s" }}
        ></div>
        <div
          className="absolute top-1/2 left-1/2 w-72 h-72 bg-indigo-600/20 rounded-full mix-blend-multiply filter blur-3xl -translate-x-1/2 -translate-y-1/2 animate-float"
          style={{ animationDelay: "1s" }}
        ></div>
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center gap-6">
        {/* Logo circle with glow */}
        <div className="relative mb-4">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full blur-2xl animate-glow-pulse"></div>
          <div className="relative w-24 h-24 bg-gradient-to-br from-purple-600 to-blue-600 rounded-full flex items-center justify-center shadow-2xl">
            <div className="text-5xl font-black text-white drop-shadow-lg">💬</div>
          </div>
        </div>

        {/* Main text */}
        <div className="text-center">
          <h1 className="text-5xl font-black text-white mb-2 drop-shadow-lg tracking-tight">ACTOGRAM</h1>
          <div className="h-1 w-24 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full mx-auto mb-4"></div>
          <p className="text-lg text-blue-100 font-semibold">Secure Messaging Platform</p>
        </div>

        {/* Company branding */}
        <div className="mt-6 flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-purple-400 to-blue-400"></div>
          <span className="text-white/80 font-medium text-sm">by</span>
          <span className="text-2xl font-black bg-gradient-to-r from-purple-300 to-blue-300 bg-clip-text text-transparent">
            WeUz
          </span>
        </div>

        {/* Loading indicator */}
        <div className="mt-6 flex gap-2">
          <div className="w-2 h-2 rounded-full bg-purple-400 animate-bounce"></div>
          <div className="w-2 h-2 rounded-full bg-blue-400 animate-bounce" style={{ animationDelay: "0.1s" }}></div>
          <div className="w-2 h-2 rounded-full bg-purple-400 animate-bounce" style={{ animationDelay: "0.2s" }}></div>
        </div>
      </div>
    </div>
  )
}
