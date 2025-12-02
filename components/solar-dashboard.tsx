'use client'

import { useEffect, useState } from 'react'
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Sun, Zap, TrendingUp, Gauge, AlertCircle, Wifi, Activity } from "lucide-react"

export function SolarDashboard() {
  const [animatedValues, setAnimatedValues] = useState({
    generation: 0,
    panels: 0,
    efficiency: 0,
    temperature: 0,
  })

  const [chartAnimated, setChartAnimated] = useState(false)

  const solarData = {
    totalGeneration: 847.5,
    totalPanels: 410,
    efficiency: 94.5,
    temperature: 28,
    departmentData: [
      { name: 'Engineering', percentage: 29, color: 'from-primary to-primary/80' },
      { name: 'Science', percentage: 23, color: 'from-accent to-accent/80' },
      { name: 'Administration', percentage: 20, color: 'from-primary/60 to-primary/40' },
      { name: 'Library', percentage: 17, color: 'from-accent/60 to-accent/40' },
      { name: 'Dormitory', percentage: 11, color: 'from-primary/40 to-primary/20' },
    ],
    consumptionData: [
      { dept: 'Engineering', consumption: 340, color: 'bg-primary' },
      { dept: 'Science', consumption: 280, color: 'bg-accent' },
      { dept: 'Admin', consumption: 180.7, color: 'bg-primary/70' },
      { dept: 'Library', consumption: 200, color: 'bg-accent/70' },
      { dept: 'Dormitory', consumption: 190, color: 'bg-primary/50' },
    ],
  }

  // Animate counter values
  useEffect(() => {
    const animationDuration = 1500
    const steps = 60
    const stepDuration = animationDuration / steps

    let currentStep = 0
    const interval = setInterval(() => {
      currentStep++
      const progress = currentStep / steps

      setAnimatedValues({
        generation: Math.floor(solarData.totalGeneration * progress),
        panels: Math.floor(solarData.totalPanels * progress),
        efficiency: Math.floor(solarData.efficiency * progress * 10) / 10,
        temperature: Math.floor(solarData.temperature * progress),
      })

      if (currentStep >= steps) {
        clearInterval(interval)
        setAnimatedValues({
          generation: solarData.totalGeneration,
          panels: solarData.totalPanels,
          efficiency: solarData.efficiency,
          temperature: solarData.temperature,
        })
      }
    }, stepDuration)

    return () => clearInterval(interval)
  }, [])

  // Trigger chart animation
  useEffect(() => {
    const timer = setTimeout(() => setChartAnimated(true), 300)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="w-full">
      {/* Header with Animation */}
      <div className="mb-12 animate-in fade-in slide-in-from-top-4 duration-700">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-3 rounded-lg bg-primary/10 text-primary animate-in zoom-in duration-500">
            <Sun className="w-8 h-8 animate-spin" style={{ animationDuration: '8s' }} />
          </div>
          <div className="animate-in fade-in slide-in-from-left-4 duration-700 delay-100">
            <h2 className="text-4xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">Power Flow</h2>
            <p className="text-muted-foreground">Energy Management Dashboard</p>
          </div>
        </div>
        <div className="flex items-center gap-2 animate-in fade-in duration-700 delay-200">
          <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
          <span className="text-sm text-muted-foreground">System Status: <span className="text-green-500 font-semibold">Online</span></span>
        </div>
      </div>

      {/* Key Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {/* Total Generation */}
        <Card className="border-2 border-primary/20 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <CardContent className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-sm text-muted-foreground mb-2">Total Generation</p>
                <p className="text-3xl font-bold text-primary">{animatedValues.generation.toFixed(1)} <span className="text-lg">kW</span></p>
              </div>
              <div className="p-3 rounded-lg bg-primary/10 text-primary animate-in zoom-in duration-500 delay-100">
                <Sun className="w-6 h-6" />
              </div>
            </div>
            <div className="w-full bg-secondary rounded-full h-1 overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-1000"
                style={{ width: chartAnimated ? '85%' : '0%' }}
              ></div>
            </div>
            <p className="text-xs text-muted-foreground mt-2">Current Output</p>
          </CardContent>
        </Card>

        {/* Total Panels */}
        <Card className="border-2 border-primary/20 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
          <CardContent className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-sm text-muted-foreground mb-2">Total Panels</p>
                <p className="text-3xl font-bold text-primary">{animatedValues.panels}</p>
              </div>
              <div className="p-3 rounded-lg bg-primary/10 text-primary animate-in zoom-in duration-500 delay-150">
                <Gauge className="w-6 h-6" />
              </div>
            </div>
            <div className="w-full bg-secondary rounded-full h-1 overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-1000"
                style={{ width: chartAnimated ? '90%' : '0%' }}
              ></div>
            </div>
            <p className="text-xs text-muted-foreground mt-2">Active Units</p>
          </CardContent>
        </Card>

        {/* Efficiency */}
        <Card className="border-2 border-primary/20 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200">
          <CardContent className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-sm text-muted-foreground mb-2">Efficiency</p>
                <p className="text-3xl font-bold text-primary">{animatedValues.efficiency.toFixed(1)}<span className="text-lg">%</span></p>
              </div>
              <div className="p-3 rounded-lg bg-primary/10 text-primary animate-in zoom-in duration-500 delay-200">
                <TrendingUp className="w-6 h-6" />
              </div>
            </div>
            <div className="w-full bg-secondary rounded-full h-1 overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-1000"
                style={{ width: chartAnimated ? '94%' : '0%' }}
              ></div>
            </div>
            <p className="text-xs text-muted-foreground mt-2">Optimal</p>
          </CardContent>
        </Card>

        {/* Temperature */}
        <Card className="border-2 border-primary/20 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
          <CardContent className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-sm text-muted-foreground mb-2">Temperature</p>
                <p className="text-3xl font-bold text-primary">{animatedValues.temperature}<span className="text-lg">°C</span></p>
              </div>
              <div className="p-3 rounded-lg bg-primary/10 text-primary animate-in zoom-in duration-500 delay-250">
                <Zap className="w-6 h-6" />
              </div>
            </div>
            <div className="w-full bg-secondary rounded-full h-1 overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-1000"
                style={{ width: chartAnimated ? '80%' : '0%' }}
              ></div>
            </div>
            <p className="text-xs text-muted-foreground mt-2">Ambient Temp</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Department-wise Solar Generation */}
        <Card className="border-2 border-primary/20 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 animate-in fade-in slide-in-from-left-4 duration-700 delay-400">
          <CardContent className="p-8">
            <h3 className="text-xl font-bold mb-8 flex items-center gap-2">
              <Activity className="w-5 h-5 text-primary" />
              Department-wise Solar Generation
            </h3>
            
            <div className="flex items-center justify-center gap-8">
              {/* Pie Chart Representation */}
              <div className="relative w-48 h-48 animate-in zoom-in duration-700 delay-500">
                <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-lg">
                  {/* Pie segments with animation */}
                  <circle cx="100" cy="100" r="80" fill="none" stroke="hsl(var(--color-border))" strokeWidth="1" />
                  
                  {/* Engineering 29% */}
                  <path 
                    d="M 100 20 A 80 80 0 0 1 158.8 48.2 L 129.4 74.1 A 40 40 0 0 0 100 60 Z" 
                    fill="hsl(var(--color-primary))" 
                    opacity="0.9"
                    className="hover:opacity-100 transition-opacity cursor-pointer"
                  />
                  
                  {/* Science 23% */}
                  <path 
                    d="M 158.8 48.2 A 80 80 0 0 1 172.7 126.1 L 136.35 63.05 A 40 40 0 0 0 129.4 74.1 Z" 
                    fill="hsl(var(--color-accent))" 
                    opacity="0.9"
                    className="hover:opacity-100 transition-opacity cursor-pointer"
                  />
                  
                  {/* Administration 20% */}
                  <path 
                    d="M 172.7 126.1 A 80 80 0 0 1 122.8 166.8 L 111.4 133.4 A 40 40 0 0 0 136.35 63.05 Z" 
                    fill="hsl(var(--color-primary))" 
                    opacity="0.7"
                    className="hover:opacity-100 transition-opacity cursor-pointer"
                  />
                  
                  {/* Library 17% */}
                  <path 
                    d="M 122.8 166.8 A 80 80 0 0 1 50.4 171.2 L 75.2 135.6 A 40 40 0 0 0 111.4 133.4 Z" 
                    fill="hsl(var(--color-accent))" 
                    opacity="0.7"
                    className="hover:opacity-100 transition-opacity cursor-pointer"
                  />
                  
                  {/* Dormitory 11% */}
                  <path 
                    d="M 50.4 171.2 A 80 80 0 0 1 100 20 L 100 60 A 40 40 0 0 0 75.2 135.6 Z" 
                    fill="hsl(var(--color-primary))" 
                    opacity="0.5"
                    className="hover:opacity-100 transition-opacity cursor-pointer"
                  />
                </svg>
              </div>

              {/* Legend */}
              <div className="space-y-3">
                {solarData.departmentData.map((dept, idx) => (
                  <div 
                    key={dept.name} 
                    className="flex items-center gap-3 animate-in fade-in slide-in-from-right-4 duration-500"
                    style={{ animationDelay: `${500 + idx * 100}ms` }}
                  >
                    <div className={`w-4 h-4 rounded-full bg-gradient-to-r ${dept.color} hover:scale-125 transition-transform`}></div>
                    <div className="hover:translate-x-1 transition-transform">
                      <p className="text-sm font-medium">{dept.name}</p>
                      <p className="text-xs text-muted-foreground">{dept.percentage}%</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Department-wise Consumption */}
        <Card className="border-2 border-primary/20 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 animate-in fade-in slide-in-from-right-4 duration-700 delay-400">
          <CardContent className="p-8">
            <h3 className="text-xl font-bold mb-8 flex items-center gap-2">
              <Zap className="w-5 h-5 text-primary" />
              Department-wise Consumption
            </h3>
            
            <div className="space-y-6">
              {solarData.consumptionData.map((item, idx) => (
                <div 
                  key={item.dept} 
                  className="space-y-2 animate-in fade-in duration-500"
                  style={{ animationDelay: `${400 + idx * 100}ms` }}
                >
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">{item.dept}</span>
                    <span className="text-sm font-semibold text-primary">{item.consumption} kW</span>
                  </div>
                  <div className="w-full bg-secondary rounded-full h-2 overflow-hidden">
                    <div 
                      className={`h-full ${item.color} transition-all duration-1000 hover:h-3`}
                      style={{ 
                        width: chartAnimated ? `${(item.consumption / 340) * 100}%` : '0%'
                      }}
                    ></div>
                  </div>
                </div>
              ))}
              
              {/* Tooltip */}
              <div className="mt-8 p-4 bg-primary/5 border border-primary/20 rounded-lg hover:bg-primary/10 hover:border-primary/40 transition-all duration-300 animate-in fade-in duration-700 delay-700">
                <p className="text-sm font-semibold text-foreground mb-1 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                  Dormitory Consumption
                </p>
                <p className="text-xs text-muted-foreground">Consumption (kW): 180.7</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Status Footer */}
      <div className="mt-12 p-6 bg-primary/5 border border-primary/20 rounded-lg flex items-center justify-between hover:bg-primary/10 hover:border-primary/40 transition-all duration-300 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-800">
        <div className="flex items-center gap-3">
          <Wifi className="w-5 h-5 text-primary animate-pulse" />
          <div>
            <p className="text-sm font-medium">System Connected</p>
            <p className="text-xs text-muted-foreground">All sensors operational</p>
          </div>
        </div>
        <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/30 animate-in zoom-in duration-500 delay-900">
          <span className="inline-block w-2 h-2 rounded-full bg-green-500 mr-2 animate-pulse"></span>
          Live
        </Badge>
      </div>
    </div>
  )
}
