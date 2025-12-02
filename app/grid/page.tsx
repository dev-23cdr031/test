'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Area, AreaChart, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis } from 'recharts'
import { Zap, TrendingUp, Gauge, AlertCircle, Wifi, Activity, Cloud, CheckCircle2, AlertTriangle } from "lucide-react"

interface AnimatedValues {
  frequency: number
  voltage: number
  load: number
  stability: number
}

interface HourlyLoadData {
  time: string
  demand: number
  supply: number
  renewable: number
}

interface FrequencyData {
  time: string
  frequency: number
  voltage: number
}

interface RegionData {
  name: string
  value: number
  demand: number
  supply: number
}

interface GridStabilityData {
  metric: string
  value: number
  max: number
}

interface DemandForecastData {
  hour: string
  actual: number
  forecast: number
  baseline: number
}

interface InterconnectionData {
  name: string
  value: number
}

interface GenerationSourcesData {
  source: string
  fossil: number
  hydro: number
  solar: number
  wind: number
}

export default function GridPage() {
  const [animatedValues, setAnimatedValues] = useState<AnimatedValues>({
    frequency: 0,
    voltage: 0,
    load: 0,
    stability: 0,
  })

  const [chartAnimated, setChartAnimated] = useState(false)

  const hourlyLoadData: HourlyLoadData[] = [
    { time: '12 AM', demand: 420, supply: 450, renewable: 180 },
    { time: '3 AM', demand: 380, supply: 400, renewable: 150 },
    { time: '6 AM', demand: 520, supply: 550, renewable: 220 },
    { time: '9 AM', demand: 680, supply: 700, renewable: 380 },
    { time: '12 PM', demand: 750, supply: 760, renewable: 450 },
    { time: '3 PM', demand: 700, supply: 710, renewable: 420 },
    { time: '6 PM', demand: 820, supply: 830, renewable: 320 },
    { time: '9 PM', demand: 600, supply: 620, renewable: 120 },
  ]

  const frequencyData: FrequencyData[] = [
    { time: '12:00', frequency: 50.02, voltage: 230 },
    { time: '02:00', frequency: 49.98, voltage: 229.5 },
    { time: '04:00', frequency: 50.01, voltage: 230.2 },
    { time: '06:00', frequency: 50.05, voltage: 230.8 },
    { time: '08:00', frequency: 49.97, voltage: 229.8 },
    { time: '10:00', frequency: 50.03, voltage: 230.5 },
    { time: '12:00', frequency: 50.00, voltage: 230.1 },
    { time: '14:00', frequency: 49.99, voltage: 230.0 },
    { time: '16:00', frequency: 50.02, voltage: 230.3 },
  ]

  const regionData: RegionData[] = [
    { name: 'North Zone', value: 24, demand: 320, supply: 340 },
    { name: 'South Zone', value: 28, demand: 380, supply: 395 },
    { name: 'East Zone', value: 22, demand: 280, supply: 305 },
    { name: 'West Zone', value: 26, demand: 350, supply: 360 },
  ]

  const gridStabilityData: GridStabilityData[] = [
    { metric: 'Frequency', value: 50.02, max: 50.5 },
    { metric: 'Voltage', value: 230, max: 250 },
    { metric: 'Load Factor', value: 85, max: 100 },
    { metric: 'Reserve Margin', value: 72, max: 100 },
    { metric: 'Renewable %', value: 45, max: 100 },
  ]

  const demandForecastData: DemandForecastData[] = [
    { hour: '14:00', actual: 680, forecast: 700, baseline: 650 },
    { hour: '15:00', actual: 710, forecast: 720, baseline: 680 },
    { hour: '16:00', actual: 750, forecast: 740, baseline: 700 },
    { hour: '17:00', actual: 820, forecast: 810, baseline: 750 },
    { hour: '18:00', actual: 850, forecast: 860, baseline: 800 },
    { hour: '19:00', actual: 780, forecast: 790, baseline: 740 },
    { hour: '20:00', actual: 720, forecast: 730, baseline: 680 },
  ]

  const interconnectionData: InterconnectionData[] = [
    { name: 'Local Generation', value: 35 },
    { name: 'Renewable Integration', value: 30 },
    { name: 'Grid Import', value: 20 },
    { name: 'Reserve Capacity', value: 15 },
  ]

  const generationSourcesData: GenerationSourcesData[] = [
    { source: '12 AM', fossil: 250, hydro: 80, solar: 0, wind: 120 },
    { source: '4 AM', fossil: 280, hydro: 70, solar: 0, wind: 50 },
    { source: '8 AM', fossil: 200, hydro: 80, solar: 120, wind: 150 },
    { source: '12 PM', fossil: 180, hydro: 90, solar: 240, wind: 250 },
    { source: '4 PM', fossil: 150, hydro: 85, solar: 200, wind: 275 },
    { source: '8 PM', fossil: 280, hydro: 75, solar: 0, wind: 265 },
  ]

  const COLORS = ['#a855f7', '#d946ef', '#ec4899', '#f43f5e']

  useEffect(() => {
    const animationDuration = 1500
    const steps = 60
    const stepDuration = animationDuration / steps

    let currentStep = 0
    const interval = setInterval(() => {
      currentStep++
      const progress = currentStep / steps

      setAnimatedValues({
        frequency: 49.85 + Math.floor(340 * progress) / 1000,
        voltage: Math.floor(2280 * progress) / 10,
        load: Math.floor(8180 * progress) / 10,
        stability: Math.floor(945 * progress) / 10,
      })

      if (currentStep >= steps) {
        clearInterval(interval)
        setAnimatedValues({
          frequency: 50.02,
          voltage: 230,
          load: 818,
          stability: 94.5,
        })
      }
    }, stepDuration)

    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const timer = setTimeout(() => setChartAnimated(true), 300)
    return () => clearTimeout(timer)
  }, [])

  const CircularGauge = ({ value, max = 100, label }: { value: number; max?: number; label: string }) => {
    const radius = 45
    const circumference = 2 * Math.PI * radius
    const percentage = (value / max) * 100
    const strokeDashoffset = circumference - (percentage / 100) * circumference

    return (
      <div className="relative w-32 h-32">
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke="hsl(var(--color-secondary))"
            strokeWidth="8"
          />
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke="url(#gaugeGradient)"
            strokeWidth="8"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className="transition-all duration-1000"
          />
          <defs>
            <linearGradient id="gaugeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#a855f7" />
              <stop offset="100%" stopColor="#d946ef" />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <p className="text-2xl font-bold text-purple-500">{value.toFixed(2)}</p>
            <p className="text-xs text-muted-foreground">{label}</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-purple-500/5 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 animate-in fade-in slide-in-from-top-4 duration-700">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 rounded-lg bg-purple-500/10 text-purple-500 animate-in zoom-in duration-500">
              <Zap className="w-8 h-8 animate-pulse" />
            </div>
            <div className="animate-in fade-in slide-in-from-left-4 duration-700 delay-100">
              <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-500 via-pink-400 to-purple-500 bg-clip-text text-transparent">Grid Management System</h1>
              <p className="text-muted-foreground">Real-time grid monitoring & stability control</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
            <span className="text-sm text-muted-foreground">Grid Status: <span className="text-green-500 font-semibold">Stable & Operational</span></span>
          </div>
        </div>

        {/* Key Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Grid Frequency */}
          <Card className="border-2 border-purple-500/20 hover:border-purple-500/50 hover:shadow-lg hover:shadow-purple-500/10 transition-all duration-300 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <CardContent className="p-6 flex flex-col items-center">
              <p className="text-sm text-muted-foreground mb-4">Grid Frequency</p>
              <CircularGauge value={animatedValues.frequency} max={50.5} label="Hz" />
              <p className="text-xs text-green-500 mt-4 font-semibold">Within Limits</p>
            </CardContent>
          </Card>

          {/* Grid Voltage */}
          <Card className="border-2 border-purple-500/20 hover:border-purple-500/50 hover:shadow-lg hover:shadow-purple-500/10 transition-all duration-300 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Grid Voltage</p>
                  <p className="text-3xl font-bold text-purple-500">{animatedValues.voltage.toFixed(1)} <span className="text-lg">V</span></p>
                </div>
                <div className="p-3 rounded-lg bg-purple-500/10 text-purple-500">
                  <Zap className="w-6 h-6" />
                </div>
              </div>
              <div className="w-full bg-secondary rounded-full h-1 overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-purple-500 to-pink-400 transition-all duration-1000"
                  style={{ width: chartAnimated ? '92%' : '0%' }}
                ></div>
              </div>
            </CardContent>
          </Card>

          {/* Current Load */}
          <Card className="border-2 border-purple-500/20 hover:border-purple-500/50 hover:shadow-lg hover:shadow-purple-500/10 transition-all duration-300 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Current Load</p>
                  <p className="text-3xl font-bold text-purple-500">{animatedValues.load.toFixed(0)} <span className="text-lg">MW</span></p>
                </div>
                <div className="p-3 rounded-lg bg-purple-500/10 text-purple-500">
                  <Activity className="w-6 h-6" />
                </div>
              </div>
              <div className="w-full bg-secondary rounded-full h-1 overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-purple-500 to-pink-400 transition-all duration-1000"
                  style={{ width: chartAnimated ? '82%' : '0%' }}
                ></div>
              </div>
            </CardContent>
          </Card>

          {/* System Stability */}
          <Card className="border-2 border-purple-500/20 hover:border-purple-500/50 hover:shadow-lg hover:shadow-purple-500/10 transition-all duration-300 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Stability Index</p>
                  <p className="text-3xl font-bold text-purple-500">{animatedValues.stability.toFixed(1)} <span className="text-lg">%</span></p>
                </div>
                <div className="p-3 rounded-lg bg-purple-500/10 text-purple-500">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
              </div>
              <div className="w-full bg-secondary rounded-full h-1 overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-purple-500 to-pink-400 transition-all duration-1000"
                  style={{ width: chartAnimated ? '94%' : '0%' }}
                ></div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Charts Section */}
        <Tabs defaultValue="load" className="mb-8 animate-in fade-in duration-700 delay-400">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="load">Load Profile</TabsTrigger>
            <TabsTrigger value="frequency">Frequency & Voltage</TabsTrigger>
            <TabsTrigger value="region">Regional Distribution</TabsTrigger>
            <TabsTrigger value="sources">Generation Mix</TabsTrigger>
          </TabsList>

          {/* Load Profile Tab */}
          <TabsContent value="load" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Hourly Load Chart */}
              <Card className="border-2 border-purple-500/20 hover:border-purple-500/50 hover:shadow-lg hover:shadow-purple-500/10 transition-all duration-300">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Activity className="w-5 h-5 text-purple-500" />
                    Hourly Load & Supply
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={hourlyLoadData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--color-border))" />
                      <XAxis dataKey="time" stroke="hsl(var(--color-muted-foreground))" />
                      <YAxis stroke="hsl(var(--color-muted-foreground))" />
                      <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--color-background))', border: '1px solid hsl(var(--color-border))' }} />
                      <Legend />
                      <Bar dataKey="demand" fill="#a855f7" name="Demand (MW)" radius={[8, 8, 0, 0]} />
                      <Bar dataKey="supply" fill="#d946ef" name="Supply (MW)" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Demand Forecast */}
              <Card className="border-2 border-purple-500/20 hover:border-purple-500/50 hover:shadow-lg hover:shadow-purple-500/10 transition-all duration-300">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-purple-500" />
                    Demand Forecast vs Actual
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={demandForecastData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--color-border))" />
                      <XAxis dataKey="hour" stroke="hsl(var(--color-muted-foreground))" />
                      <YAxis stroke="hsl(var(--color-muted-foreground))" />
                      <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--color-background))', border: '1px solid hsl(var(--color-border))' }} />
                      <Legend />
                      <Line type="monotone" dataKey="actual" stroke="#a855f7" name="Actual (MW)" strokeWidth={2} />
                      <Line type="monotone" dataKey="forecast" stroke="#d946ef" name="Forecast (MW)" strokeWidth={2} strokeDasharray="5 5" />
                      <Line type="monotone" dataKey="baseline" stroke="#ec4899" name="Baseline (MW)" strokeWidth={2} strokeDasharray="5 5" />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Frequency & Voltage Tab */}
          <TabsContent value="frequency" className="space-y-6">
            <div className="grid grid-cols-1 gap-6">
              {/* Frequency & Voltage Trends */}
              <Card className="border-2 border-purple-500/20 hover:border-purple-500/50 hover:shadow-lg hover:shadow-purple-500/10 transition-all duration-300">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Gauge className="w-5 h-5 text-purple-500" />
                    Grid Frequency & Voltage Stability
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={350}>
                    <LineChart data={frequencyData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--color-border))" />
                      <XAxis dataKey="time" stroke="hsl(var(--color-muted-foreground))" />
                      <YAxis yAxisId="left" stroke="hsl(var(--color-muted-foreground))" />
                      <YAxis yAxisId="right" orientation="right" stroke="hsl(var(--color-muted-foreground))" />
                      <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--color-background))', border: '1px solid hsl(var(--color-border))' }} />
                      <Legend />
                      <Line yAxisId="left" type="monotone" dataKey="frequency" stroke="#a855f7" name="Frequency (Hz)" strokeWidth={2} dot={{ r: 4 }} />
                      <Line yAxisId="right" type="monotone" dataKey="voltage" stroke="#d946ef" name="Voltage (V)" strokeWidth={2} dot={{ r: 4 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Grid Stability Radar */}
              <Card className="border-2 border-purple-500/20 hover:border-purple-500/50 hover:shadow-lg hover:shadow-purple-500/10 transition-all duration-300">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-purple-500" />
                    Grid Stability Metrics
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex justify-center">
                  <ResponsiveContainer width="100%" height={350}>
                    <RadarChart data={gridStabilityData}>
                      <PolarGrid stroke="hsl(var(--color-border))" />
                      <PolarAngleAxis dataKey="metric" />
                      <PolarRadiusAxis angle={90} domain={[0, 100]} />
                      <Radar name="Current" dataKey="value" stroke="#a855f7" fill="#a855f7" fillOpacity={0.6} />
                      <Radar name="Maximum" dataKey="max" stroke="#d946ef" fill="#d946ef" fillOpacity={0.1} />
                      <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--color-background))', border: '1px solid hsl(var(--color-border))' }} />
                      <Legend />
                    </RadarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Regional Distribution Tab */}
          <TabsContent value="region" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Regional Pie Chart */}
              <Card className="border-2 border-purple-500/20 hover:border-purple-500/50 hover:shadow-lg hover:shadow-purple-500/10 transition-all duration-300">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Gauge className="w-5 h-5 text-purple-500" />
                    Regional Load Distribution
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex justify-center">
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={regionData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={(entry) => `${entry.name} ${entry.value}%`}
                        outerRadius={100}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {regionData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--color-background))', border: '1px solid hsl(var(--color-border))' }} />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Regional Details */}
              <Card className="border-2 border-purple-500/20 hover:border-purple-500/50 hover:shadow-lg hover:shadow-purple-500/10 transition-all duration-300">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Activity className="w-5 h-5 text-purple-500" />
                    Zone-wise Demand & Supply
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {regionData.map((region, idx) => (
                      <div key={region.name} className="space-y-2 animate-in fade-in duration-500" style={{ animationDelay: `${idx * 100}ms` }}>
                        <div className="flex justify-between items-center">
                          <span className="font-medium">{region.name}</span>
                          <span className="text-purple-500 font-semibold">{region.demand}/{region.supply} MW</span>
                        </div>
                        <div className="w-full bg-secondary rounded-full h-3 overflow-hidden">
                          <div 
                            className="h-full transition-all duration-1000"
                            style={{ 
                              width: `${(region.value / 28) * 100}%`,
                              background: `linear-gradient(to right, ${COLORS[idx]}, ${COLORS[idx]}80)`
                            }}
                          ></div>
                        </div>
                        <div className="flex justify-between text-xs text-muted-foreground">
                          <span>Load Factor: {((region.demand / region.supply) * 100).toFixed(1)}%</span>
                          <span>Reserve: {region.supply - region.demand} MW</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Generation Mix Tab */}
          <TabsContent value="sources" className="space-y-6">
            <div className="grid grid-cols-1 gap-6">
              {/* Generation Sources Stacked Chart */}
              <Card className="border-2 border-purple-500/20 hover:border-purple-500/50 hover:shadow-lg hover:shadow-purple-500/10 transition-all duration-300">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-purple-500" />
                    Generation Mix by Source
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={350}>
                    <AreaChart data={generationSourcesData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--color-border))" />
                      <XAxis dataKey="source" stroke="hsl(var(--color-muted-foreground))" />
                      <YAxis stroke="hsl(var(--color-muted-foreground))" />
                      <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--color-background))', border: '1px solid hsl(var(--color-border))' }} />
                      <Legend />
                      <Area type="monotone" dataKey="fossil" stackId="1" stroke="#a855f7" fill="#a855f7" fillOpacity={0.6} name="Fossil Fuel (MW)" />
                      <Area type="monotone" dataKey="hydro" stackId="1" stroke="#d946ef" fill="#d946ef" fillOpacity={0.6} name="Hydro (MW)" />
                      <Area type="monotone" dataKey="solar" stackId="1" stroke="#f59e0b" fill="#f59e0b" fillOpacity={0.6} name="Solar (MW)" />
                      <Area type="monotone" dataKey="wind" stackId="1" stroke="#0ea5e9" fill="#0ea5e9" fillOpacity={0.6} name="Wind (MW)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Interconnection Status */}
              <Card className="border-2 border-purple-500/20 hover:border-purple-500/50 hover:shadow-lg hover:shadow-purple-500/10 transition-all duration-300">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Zap className="w-5 h-5 text-purple-500" />
                    Energy Sources Contribution
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex justify-center">
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={interconnectionData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={(entry) => `${entry.name}\n${entry.value}%`}
                        outerRadius={100}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {interconnectionData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--color-background))', border: '1px solid hsl(var(--color-border))' }} />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* System Alerts */}
        <Card className="border-2 border-purple-500/20 hover:border-purple-500/50 hover:shadow-lg hover:shadow-purple-500/10 transition-all duration-300 mb-8 animate-in fade-in duration-700 delay-400">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-purple-500" />
              Grid Health & Alerts
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
                <div className="flex items-center gap-2 mb-1">
                  <CheckCircle2 className="w-4 h-4 text-green-500" />
                  <span className="font-medium text-sm">Frequency</span>
                </div>
                <p className="text-xs text-muted-foreground">50.02 Hz - Normal</p>
              </div>
              <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
                <div className="flex items-center gap-2 mb-1">
                  <CheckCircle2 className="w-4 h-4 text-green-500" />
                  <span className="font-medium text-sm">Voltage</span>
                </div>
                <p className="text-xs text-muted-foreground">230V - Stable</p>
              </div>
              <div className="p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
                <div className="flex items-center gap-2 mb-1">
                  <AlertTriangle className="w-4 h-4 text-yellow-500" />
                  <span className="font-medium text-sm">Peak Load</span>
                </div>
                <p className="text-xs text-muted-foreground">82% Capacity Used</p>
              </div>
              <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
                <div className="flex items-center gap-2 mb-1">
                  <CheckCircle2 className="w-4 h-4 text-green-500" />
                  <span className="font-medium text-sm">Reserve</span>
                </div>
                <p className="text-xs text-muted-foreground">18% Available</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="p-6 bg-purple-500/5 border border-purple-500/20 rounded-lg flex flex-col md:flex-row items-center justify-between hover:bg-purple-500/10 hover:border-purple-500/40 transition-all duration-300 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-800">
          <div className="flex items-center gap-3 mb-4 md:mb-0">
            <Wifi className="w-5 h-5 text-purple-500 animate-pulse" />
            <div>
              <p className="text-sm font-medium">All Systems Operational</p>
              <p className="text-xs text-muted-foreground">Last updated: Live monitoring active</p>
            </div>
          </div>
          <Badge variant="secondary" className="bg-purple-500/10 text-purple-500 border-purple-500/30 animate-in zoom-in duration-500 delay-900">
            <span className="inline-block w-2 h-2 rounded-full bg-green-500 mr-2 animate-pulse"></span>
            Real-time Monitoring
          </Badge>
        </div>
      </div>
    </div>
  )
}
