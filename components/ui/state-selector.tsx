"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { MapPin } from "lucide-react"
import { nigerianStates } from "@/lib/nigeria-data"

interface StateSelectorProps {
  currentState: string
  onStateChange: (state: string) => void
}

export const StateSelector = ({ currentState, onStateChange }: StateSelectorProps) => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="relative">
      <Button
        variant="ghost"
        size="sm"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1 text-sm font-medium"
      >
        <MapPin className="h-3 w-3" />
        {currentState}
      </Button>

      {isOpen && (
        <div className="absolute top-full left-0 mt-1 w-48 bg-card border rounded-md shadow-lg z-50">
          <Select
            value={currentState}
            onValueChange={(value) => {
              onStateChange(value)
              setIsOpen(false)
            }}
          >
            <SelectTrigger className="border-0 shadow-none">
              <SelectValue placeholder="Select state" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Nationwide">Nationwide</SelectItem>
              {nigerianStates.map((state) => (
                <SelectItem key={state.name} value={state.name}>
                  {state.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      )}
    </div>
  )
}
