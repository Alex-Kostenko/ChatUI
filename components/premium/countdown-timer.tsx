"use client"

import { useState, useEffect } from "react"

interface CountdownTimerProps {
  targetDate: Date
}

export function CountdownTimer({ targetDate }: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState({ hours: 0, minutes: 0, seconds: 0 })

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = targetDate.getTime() - new Date().getTime()
      if (difference > 0) {
        setTimeLeft({
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        })
      }
    }

    calculateTimeLeft()
    const timer = setInterval(calculateTimeLeft, 1000)
    return () => clearInterval(timer)
  }, [targetDate])

  return (
    <div className="flex items-center gap-2 text-foreground">
      <div className="flex flex-col items-center">
        <span className="text-xl font-bold lg:text-2xl">{String(timeLeft.hours).padStart(2, "0")}</span>
        <span className="text-xs text-muted">Hrs</span>
      </div>
      <span className="text-xl font-bold">:</span>
      <div className="flex flex-col items-center">
        <span className="text-xl font-bold lg:text-2xl">{String(timeLeft.minutes).padStart(2, "0")}</span>
        <span className="text-xs text-muted">Min</span>
      </div>
      <span className="text-xl font-bold">:</span>
      <div className="flex flex-col items-center">
        <span className="text-xl font-bold lg:text-2xl">{String(timeLeft.seconds).padStart(2, "0")}</span>
        <span className="text-xs text-muted">Sec</span>
      </div>
    </div>
  )
}
