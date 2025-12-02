"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils.js"
import { Button } from "@/components/ui/button"
import ThemeToggle from "@/components/theme-toggle.jsx"
import { Menu, X } from "lucide-react"
import { useState } from "react"

const mainNav = [
  { href: "/", label: "Home" },
  { href: "/virtual-power-plant", label: "VPP" },
  { href: "/chatbot", label: "AI Chat" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/solar", label: "Solar" },
  { href: "/wind", label: "Wind" },
  { href: "/grid", label: "Grid" },
  { href: "/battery", label: "Battery" },
]

const moreNav = [
  { href: "/digital-twin", label: "Digital Twin" },
  { href: "/gamified", label: "Gamified" },
  { href: "/trading", label: "Trading" },
  { href: "/engagement", label: "Portal" },
]

export default function SiteHeader() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="w-full flex h-16 items-center px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2 font-semibold flex-shrink-0">
          <span className="inline-block h-2 w-2 rounded-sm bg-primary" aria-hidden />
          <span>Green Orchestrator</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8 flex-1 justify-center mx-auto">
          {mainNav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={cn(
                "text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-200",
                pathname === n.href && "text-foreground",
              )}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3 lg:gap-4 ml-auto">
          <ThemeToggle />
          
          <Button asChild size="sm" variant="outline" className="hidden sm:inline-flex">
            <Link href="/login">Sign In</Link>
          </Button>
          <Button asChild size="sm" className="hidden lg:inline-flex bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600">
            <Link href="/signup">Sign Up</Link>
          </Button>

          <div className="relative">
            <Button 
              variant="ghost" 
              size="sm" 
              className={cn(
                "gap-2 transition-all duration-300 ease-in-out px-3",
                isOpen && "bg-accent text-accent-foreground"
              )}
              onClick={() => setIsOpen(!isOpen)}
            >
              <div className="relative w-4 h-4 flex items-center justify-center">
                <Menu 
                  className={cn(
                    "h-4 w-4 absolute transition-all duration-300 ease-in-out",
                    isOpen ? "opacity-0 rotate-90 scale-0" : "opacity-100 rotate-0 scale-100"
                  )} 
                />
                <X 
                  className={cn(
                    "h-4 w-4 absolute transition-all duration-300 ease-in-out",
                    isOpen ? "opacity-100 rotate-0 scale-100" : "opacity-0 -rotate-90 scale-0"
                  )} 
                />
              </div>
              <span className="hidden sm:inline transition-all duration-300">
                {isOpen ? "Close" : "More"}
              </span>
            </Button>
            
            {isOpen && (
              <div className="absolute right-0 mt-2 w-56 bg-popover border rounded-lg shadow-xl z-50 overflow-hidden">
                {moreNav.map((n, idx) => (
                  <Link
                    key={n.href}
                    href={n.href}
                    className={cn(
                      "block px-4 py-3 text-sm font-medium text-popover-foreground hover:bg-accent hover:text-accent-foreground transition-colors duration-150",
                      idx !== moreNav.length - 1 && "border-b border-border"
                    )}
                    onClick={() => setIsOpen(false)}
                  >
                    {n.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}

export { SiteHeader }
