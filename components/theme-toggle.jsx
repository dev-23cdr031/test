"use client"

import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"
import { useEffect, useState } from "react"
import { Sun, Moon } from "lucide-react"
import { cn } from "@/lib/utils.js"

export default function ThemeToggle() {
  const { theme, setTheme, resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  const active = mounted ? (resolvedTheme ?? theme) : "system"
  const isDark = active === "dark"

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={() => setTheme(active === "dark" ? "light" : "dark")}
      title="Toggle theme"
      aria-label="Toggle theme"
      className={cn(
        "relative transition-all duration-300 ease-in-out px-3",
        isDark && "bg-accent text-accent-foreground"
      )}
    >
      <div className="relative w-4 h-4 flex items-center justify-center">
        <Sun 
          className={cn(
            "h-4 w-4 absolute transition-all duration-300 ease-in-out",
            isDark ? "opacity-0 rotate-90 scale-0" : "opacity-100 rotate-0 scale-100"
          )} 
        />
        <Moon 
          className={cn(
            "h-4 w-4 absolute transition-all duration-300 ease-in-out",
            isDark ? "opacity-100 rotate-0 scale-100" : "opacity-0 -rotate-90 scale-0"
          )} 
        />
      </div>
    </Button>
  )
}
