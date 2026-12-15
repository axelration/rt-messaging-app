// components/global-alert.tsx
'use client'

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { useAlertStore } from "@/store/alert.store"
import { X } from "lucide-react"
import { useEffect, useRef, useState } from "react"

const AUTO_CLOSE_MS = 5000

export function GlobalAlert() {
  const { show, title, message, type, clearAlert } = useAlertStore()
  const nextIdRef = useRef(0)
  const currentIdRef = useRef<number | null>(null)
  const [alerts, setAlerts] = useState<Array<{
    id: number
    title: typeof title
    message: typeof message
    type: typeof type
  }>>([])

  useEffect(() => {
    if (!show) {
      const currentId = currentIdRef.current
      if (currentId !== null) {
        setAlerts((current) => current.filter((alert) => alert.id !== currentId))
        currentIdRef.current = null
      }
      return
    }

    const id = nextIdRef.current++
    currentIdRef.current = id
    setAlerts((current) => [...current, { id, title, message, type }])
  }, [show, title, message, type])

  useEffect(() => {
    const timers = alerts.map((alert) =>
      window.setTimeout(() => {
        setAlerts((current) => current.filter((item) => item.id !== alert.id))

        if (currentIdRef.current === alert.id) {
          currentIdRef.current = null
          clearAlert()
        }
      }, AUTO_CLOSE_MS)
    )

    return () => timers.forEach((timer) => window.clearTimeout(timer))
  }, [alerts, clearAlert])

  const removeAlert = (id: number) => {
    setAlerts((current) => current.filter((alert) => alert.id !== id))

    if (currentIdRef.current === id) {
      currentIdRef.current = null
      clearAlert()
    }
  }

  if (alerts.length === 0) return null

  return (
    <div className="
      fixed inset-x-4 top-1/2 -translate-y-1/2 z-50
      w-auto max-w-[90%] mx-auto
      lg:inset-x-auto lg:top-4 lg:right-4 lg:translate-y-0
      lg:w-full lg:max-w-md
      space-y-3
    ">
      {alerts.map((alert) => (
        <div
          key={alert.id}
          className="animate-in fade-in zoom-in-95 lg:slide-in-from-top-4"
        >
          <Alert variant={alert.type} className="shadow-2xl border-2">
            <div className="flex justify-between items-start gap-4">
              <div className="py-2 lg:py-0">
                <AlertTitle className="text-lg lg:text-base font-bold">
                  {alert.title}
                </AlertTitle>
                <AlertDescription className="text-base lg:text-sm mt-1">
                  {alert.message}
                </AlertDescription>
              </div>
              <button
                type="button"
                aria-label="Close alert"
                onClick={() => removeAlert(alert.id)}
                className="text-muted-foreground hover:text-foreground p-1"
              >
                <X className="h-6 w-6 lg:h-4 lg:w-4" />
              </button>
            </div>
          </Alert>
        </div>
      ))}
    </div>
  )
}
