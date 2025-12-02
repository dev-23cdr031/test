'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Area, AreaChart, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis } from 'recharts'
import { Zap, TrendingUp, Gauge, AlertCircle, Wifi, Activity, Cloud, CheckCircle2, AlertTriangle, Thermometer, Battery } from "lucide-react"

interface AnimatedValues {
  soc: number
  voltage: number
  current: number
  temperature: number
  health: number
}

interface ChargeDischargeData {
  time: string
  charge: number
  discharge: number
  soc: number
}

interface CellBalanceData {
  cell: string
  voltage: number
  temp: number
}

interface TemperatureData {
  time: string
  pack: number
  cell1: number
  cell8: number
}

interface CycleHistoryData {
  day: string
  cycles: number
  depth: number
}

interface EfficiencyData {
  hour: string
  roundTrip: number
  charge: number
  discharge: number
}

interface BatteryHealthData {
  metric: string
  value: number
  max: number
}

interface PowerFlowData {
  name: string
  value: number
}

export default function BatteryPage() {
  const [animatedValues, setAnimatedValues] = useState<AnimatedValues>({
    soc: 0,
    voltage: 0,
    current: 0,
    temperature: 0,
    health: 0,
  })

  const [chartAnimated, setChartAnimated] = useState(false)

  const chargeDischargeData: ChargeDischargeData[] = [
    { time: '12 AM', charge: 5, discharge: 15, soc: 45 },
    { time: '3 AM', charge: 3, discharge: 8, soc: 52 },
    { time: '6 AM', charge: 20, discharge: 5, soc: 68 },
    { time: '9 AM', charge: 35, discharge: 10, soc: 78 },
    { time: '12 PM', charge: 40, discharge: 25, soc: 82 },
    { time: '3 PM', charge: 30, discharge: 35, soc: 72 },
    { time: '6 PM', charge: 15, discharge: 40, soc: 58 },
    { time: '9 PM', charge: 8, discharge: 12, soc: 48 },
  ]

  const cellBalanceData: CellBalanceData[] = [
    { cell: 'Cell 1', voltage: 3.82, temp: 28 },
    { cell: 'Cell 2', voltage: 3.81, temp: 28.2 },
    { cell: 'Cell 3', voltage: 3.82, temp: 28.1 },
    { cell: 'Cell 4', voltage: 3.80, temp: 27.9 },
    { cell: 'Cell 5', voltage: 3.81, temp: 28.0 },
    { cell: 'Cell 6', voltage: 3.82, temp: 28.2 },
    { cell: 'Cell 7', voltage: 3.81, temp: 27.95 },
    { cell: 'Cell 8', voltage: 3.82, temp: 28.1 },
  ]

  const temperatureData: TemperatureData[] = [
    { time: '12:00', pack: 28.0, cell1: 28.1, cell8: 28.2 },
    { time: '02:00', pack: 26.5, cell1: 26.6, cell8: 26.8 },
    { time: '04:00', pack: 25.8, cell1: 25.9, cell8: 26.0 },
    { time: '06:00', pack: 27.2, cell1: 27.3, cell8: 27.5 },
    { time: '08:00', pack: 29.8, cell1: 29.9, cell8: 30.2 },
    { time: '10:00', pack: 31.5, cell1: 31.6, cell8: 32.0 },
    { time: '12:00', pack: 32.1, cell1: 32.2, cell8: 32.5 },
    { time: '14:00', pack: 31.2, cell1: 31.3, cell8: 31.6 },
  ]

  const cycleHistoryData: CycleHistoryData[] = [
    { day: 'Mon', cycles: 2, depth: 45 },
    { day: 'Tue', cycles: 3, depth: 52 },
    { day: 'Wed', cycles: 2, depth: 38 },
    { day: 'Thu', cycles: 4, depth: 65 },
    { day: 'Fri', cycles: 3, depth: 48 },
    { day: 'Sat', cycles: 5, depth: 78 },
    { day: 'Sun', cycles: 2, depth: 35 },
  ]

  const efficiencyData: EfficiencyData[] = [
    { hour: '0', roundTrip: 94.2, charge: 96.5, discharge: 97.8 },
    { hour: '4', roundTrip: 93.8, charge: 96.2, discharge: 97.5 },
    { hour: '8', roundTrip: 94.5, charge: 96.8, discharge: 98.0 },
    { hour: '12', roundTrip: 92.1, charge: 95.5, discharge: 96.8 },
    { hour: '16', roundTrip: 93.3, charge: 95.9, discharge: 97.2 },
    { hour: '20', roundTrip: 94.0, charge: 96.3, discharge: 97.6 },
  ]

  const batteryHealthData: BatteryHealthData[] = [
    { metric: 'Capacity', value: 95.2, max: 100 },
    { metric: 'Resistance', value: 82.5, max: 100 },
    { metric: 'Cycle Life', value: 88.0, max: 100 },
    { metric: 'Temperature', value: 91.5, max: 100 },
    { metric: 'Voltage Balance', value: 96.8, max: 100 },
  ]

  const powerFlowData: PowerFlowData[] = [
    { name: 'Charging', value: 35 },
    { name: 'Discharging', value: 40 },
    { name: 'Idle', value: 25 },
  ]

  const COLORS = ['#ec4899', '#f472b6', '#fbcfe8', '#fce7f3']

  useEffect(() => {
    const animationDuration = 1500
    const steps = 60
    const stepDuration = animationDuration / steps

    let currentStep = 0
    const interval = setInterval(() => {
      currentStep++
      const progress = currentStep / steps

      setAnimatedValues({
        soc: Math.floor(825 * progress) / 10,
        voltage: Math.floor(4815 * progress) / 100,
        current: Math.floor(450 * progress) / 10,
        temperature: Math.floor(320 * progress) / 10,
        health: Math.floor(952 * progress) / 10,
      })

      if (currentStep >= steps) {
        clearInterval(interval)
        setAnimatedValues({
          soc: 82.5,
          voltage: 48.15,
          current: 45.0,
          temperature: 32.0,
          health: 95.2,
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
            stroke="url(#batteryGradient)"
            strokeWidth="8"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className="transition-all duration-1000"
          />
          <defs>
            <linearGradient id="batteryGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ec4899" />
              <stop offset="100%" stopColor="#f472b6" />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <p className="text-2xl font-bold text-pink-500">{value.toFixed(1)}</p>
            <p className="text-xs text-muted-foreground">{label}</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-pink-500/5 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 animate-in fade-in slide-in-from-top-4 duration-700">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 rounded-lg bg-pink-500/10 text-pink-500 animate-in zoom-in duration-500">
              <Battery className="w-8 h-8 animate-pulse" />
            </div>
            <div className="animate-in fade-in slide-in-from-left-4 duration-700 delay-100">
              <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-pink-500 via-rose-400 to-pink-500 bg-clip-text text-transparent">Battery Management System</h1>
              <p className="text-muted-foreground">Real-time battery monitoring & health analytics</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
            <span className="text-sm text-muted-foreground">System Status: <span className="text-green-500 font-semibold">Healthy & Operational</span></span>
          </div>
        </div>

        {/* Key Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
          {/* State of Charge */}
          <Card className="border-2 border-pink-500/20 hover:border-pink-500/50 hover:shadow-lg hover:shadow-pink-500/10 transition-all duration-300 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <CardContent className="p-6 flex flex-col items-center">
              <p className="text-sm text-muted-foreground mb-4">State of Charge</p>
              <CircularGauge value={animatedValues.soc} max={100} label="%" />
              <p className="text-xs text-green-500 mt-4 font-semibold">Excellent</p>
            </CardContent>
          </Card>

          {/* Pack Voltage */}
          <Card className="border-2 border-pink-500/20 hover:border-pink-500/50 hover:shadow-lg hover:shadow-pink-500/10 transition-all duration-300 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Pack Voltage</p>
                  <p className="text-3xl font-bold text-pink-500">{animatedValues.voltage.toFixed(2)} <span className="text-lg">V</span></p>
                </div>
                <div className="p-3 rounded-lg bg-pink-500/10 text-pink-500">
                  <Zap className="w-6 h-6" />
                </div>
              </div>
              <div className="w-full bg-secondary rounded-full h-1 overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-pink-500 to-rose-400 transition-all duration-1000"
                  style={{ width: chartAnimated ? '96%' : '0%' }}
                ></div>
              </div>
            </CardContent>
          </Card>

          {/* Charge/Discharge Current */}
          <Card className="border-2 border-pink-500/20 hover:border-pink-500/50 hover:shadow-lg hover:shadow-pink-500/10 transition-all duration-300 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Current</p>
                  <p className="text-3xl font-bold text-pink-500">{animatedValues.current.toFixed(1)} <span className="text-lg">A</span></p>
                </div>
                <div className="p-3 rounded-lg bg-pink-500/10 text-pink-500">
                  <Activity className="w-6 h-6" />
                </div>
              </div>
              <div className="w-full bg-secondary rounded-full h-1 overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-pink-500 to-rose-400 transition-all duration-1000"
                  style={{ width: chartAnimated ? '90%' : '0%' }}
                ></div>
              </div>
            </CardContent>
          </Card>

          {/* Temperature */}
          <Card className="border-2 border-pink-500/20 hover:border-pink-500/50 hover:shadow-lg hover:shadow-pink-500/10 transition-all duration-300 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Temperature</p>
                  <p className="text-3xl font-bold text-pink-500">{animatedValues.temperature.toFixed(1)} <span className="text-lg">°C</span></p>
                </div>
                <div className="p-3 rounded-lg bg-pink-500/10 text-pink-500">
                  <Thermometer className="w-6 h-6" />
                </div>
              </div>
              <div className="w-full bg-secondary rounded-full h-1 overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-pink-500 to-rose-400 transition-all duration-1000"
                  style={{ width: chartAnimated ? '64%' : '0%' }}
                ></div>
              </div>
            </CardContent>
          </Card>

          {/* Battery Health */}
          <Card className="border-2 border-pink-500/20 hover:border-pink-500/50 hover:shadow-lg hover:shadow-pink-500/10 transition-all duration-300 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-400">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Battery Health</p>
                  <p className="text-3xl font-bold text-pink-500">{animatedValues.health.toFixed(1)} <span className="text-lg">%</span></p>
                </div>
                <div className="p-3 rounded-lg bg-pink-500/10 text-pink-500">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
              </div>
              <div className="w-full bg-secondary rounded-full h-1 overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-pink-500 to-rose-400 transition-all duration-1000"
                  style={{ width: chartAnimated ? '95%' : '0%' }}
                ></div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Charts Section */}
        <Tabs defaultValue="charge" className="mb-8 animate-in fade-in duration-700 delay-400">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="charge">Charge Profile</TabsTrigger>
            <TabsTrigger value="temperature">Temperature</TabsTrigger>
            <TabsTrigger value="cells">Cell Balance</TabsTrigger>
            <TabsTrigger value="health">Health & Efficiency</TabsTrigger>
          </TabsList>

          {/* Charge Profile Tab */}
          <TabsContent value="charge" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Charge/Discharge Chart */}
              <Card className="border-2 border-pink-500/20 hover:border-pink-500/50 hover:shadow-lg hover:shadow-pink-500/10 transition-all duration-300">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Activity className="w-5 h-5 text-pink-500" />
                    Charge & Discharge Rates
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={chargeDischargeData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--color-border))" />
                      <XAxis dataKey="time" stroke="hsl(var(--color-muted-foreground))" />
                      <YAxis stroke="hsl(var(--color-muted-foreground))" />
                      <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--color-background))', border: '1px solid hsl(var(--color-border))' }} />
                      <Legend />
                      <Bar dataKey="charge" fill="#ec4899" name="Charge (A)" radius={[8, 8, 0, 0]} />
                      <Bar dataKey="discharge" fill="#f472b6" name="Discharge (A)" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* SoC Over Time */}
              <Card className="border-2 border-pink-500/20 hover:border-pink-500/50 hover:shadow-lg hover:shadow-pink-500/10 transition-all duration-300">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-pink-500" />
                    State of Charge Trend
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <AreaChart data={chargeDischargeData}>
                      <defs>
                        <linearGradient id="colorSoc" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#ec4899" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#ec4899" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--color-border))" />
                      <XAxis dataKey="time" stroke="hsl(var(--color-muted-foreground))" />
                      <YAxis stroke="hsl(var(--color-muted-foreground))" />
                      <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--color-background))', border: '1px solid hsl(var(--color-border))' }} />
                      <Area type="monotone" dataKey="soc" stroke="#ec4899" fillOpacity={1} fill="url(#colorSoc)" name="SoC (%)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Cycle History */}
              <Card className="border-2 border-pink-500/20 hover:border-pink-500/50 hover:shadow-lg hover:shadow-pink-500/10 transition-all duration-300">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Gauge className="w-5 h-5 text-pink-500" />
                    Weekly Cycle Activity
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={cycleHistoryData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--color-border))" />
                      <XAxis dataKey="day" stroke="hsl(var(--color-muted-foreground))" />
                      <YAxis stroke="hsl(var(--color-muted-foreground))" />
                      <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--color-background))', border: '1px solid hsl(var(--color-border))' }} />
                      <Legend />
                      <Bar dataKey="cycles" fill="#ec4899" name="Cycles" radius={[8, 8, 0, 0]} />
                      <Bar dataKey="depth" fill="#f472b6" name="Depth (%)" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Power Flow Distribution */}
              <Card className="border-2 border-pink-500/20 hover:border-pink-500/50 hover:shadow-lg hover:shadow-pink-500/10 transition-all duration-300">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Zap className="w-5 h-5 text-pink-500" />
                    Power Flow Distribution
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex justify-center">
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={powerFlowData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={(entry) => `${entry.name}\n${entry.value}%`}
                        outerRadius={100}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {powerFlowData.map((entry, index) => (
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

          {/* Temperature Tab */}
          <TabsContent value="temperature" className="space-y-6">
            <div className="grid grid-cols-1 gap-6">
              {/* Temperature Trends */}
              <Card className="border-2 border-pink-500/20 hover:border-pink-500/50 hover:shadow-lg hover:shadow-pink-500/10 transition-all duration-300">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Thermometer className="w-5 h-5 text-pink-500" />
                    Pack & Cell Temperature Monitoring
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={350}>
                    <LineChart data={temperatureData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--color-border))" />
                      <XAxis dataKey="time" stroke="hsl(var(--color-muted-foreground))" />
                      <YAxis stroke="hsl(var(--color-muted-foreground))" />
                      <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--color-background))', border: '1px solid hsl(var(--color-border))' }} />
                      <Legend />
                      <Line type="monotone" dataKey="pack" stroke="#ec4899" name="Pack Temp (°C)" strokeWidth={2} dot={{ r: 4 }} />
                      <Line type="monotone" dataKey="cell1" stroke="#f472b6" name="Cell 1 Temp (°C)" strokeWidth={2} dot={{ r: 4 }} />
                      <Line type="monotone" dataKey="cell8" stroke="#fbcfe8" name="Cell 8 Temp (°C)" strokeWidth={2} dot={{ r: 4 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Cell Balance Tab */}
          <TabsContent value="cells" className="space-y-6">
            <div className="grid grid-cols-1 gap-6">
              {/* Cell Voltage & Temperature */}
              <Card className="border-2 border-pink-500/20 hover:border-pink-500/50 hover:shadow-lg hover:shadow-pink-500/10 transition-all duration-300">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Battery className="w-5 h-5 text-pink-500" />
                    Individual Cell Voltage & Temperature
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {cellBalanceData.map((cell, idx) => (
                      <div key={cell.cell} className="space-y-2 animate-in fade-in duration-500" style={{ animationDelay: `${idx * 80}ms` }}>
                        <div className="flex justify-between items-center">
                          <span className="font-medium text-sm">{cell.cell}</span>
                          <div className="flex gap-4 text-sm">
                            <span className="text-pink-500 font-semibold">{cell.voltage.toFixed(2)}V</span>
                            <span className="text-pink-500 font-semibold">{cell.temp.toFixed(1)}°C</span>
                          </div>
                        </div>
                        <div className="w-full bg-secondary rounded-full h-2 overflow-hidden">
                          <div 
                            className="h-full bg-gradient-to-r from-pink-500 to-rose-400"
                            style={{ width: `${(cell.voltage / 4) * 100}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Cell Health Radar */}
              <Card className="border-2 border-pink-500/20 hover:border-pink-500/50 hover:shadow-lg hover:shadow-pink-500/10 transition-all duration-300">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-pink-500" />
                    Battery Health Parameters
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex justify-center">
                  <ResponsiveContainer width="100%" height={350}>
                    <RadarChart data={batteryHealthData}>
                      <PolarGrid stroke="hsl(var(--color-border))" />
                      <PolarAngleAxis dataKey="metric" />
                      <PolarRadiusAxis angle={90} domain={[0, 100]} />
                      <Radar name="Health Score" dataKey="value" stroke="#ec4899" fill="#ec4899" fillOpacity={0.6} />
                      <Radar name="Target" dataKey="max" stroke="#f472b6" fill="#f472b6" fillOpacity={0.1} />
                      <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--color-background))', border: '1px solid hsl(var(--color-border))' }} />
                      <Legend />
                    </RadarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Health & Efficiency Tab */}
          <TabsContent value="health" className="space-y-6">
            <div className="grid grid-cols-1 gap-6">
              {/* Efficiency Trends */}
              <Card className="border-2 border-pink-500/20 hover:border-pink-500/50 hover:shadow-lg hover:shadow-pink-500/10 transition-all duration-300">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-pink-500" />
                    Charging & Discharging Efficiency
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={350}>
                    <LineChart data={efficiencyData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--color-border))" />
                      <XAxis dataKey="hour" stroke="hsl(var(--color-muted-foreground))" />
                      <YAxis domain={[85, 100]} stroke="hsl(var(--color-muted-foreground))" />
                      <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--color-background))', border: '1px solid hsl(var(--color-border))' }} />
                      <Legend />
                      <Line type="monotone" dataKey="roundTrip" stroke="#ec4899" name="Round-Trip (%)" strokeWidth={2} dot={{ r: 4 }} />
                      <Line type="monotone" dataKey="charge" stroke="#f472b6" name="Charge Efficiency (%)" strokeWidth={2} dot={{ r: 4 }} />
                      <Line type="monotone" dataKey="discharge" stroke="#fbcfe8" name="Discharge Efficiency (%)" strokeWidth={2} dot={{ r: 4 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Health Stats */}
              <Card className="border-2 border-pink-500/20 hover:border-pink-500/50 hover:shadow-lg hover:shadow-pink-500/10 transition-all duration-300">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Gauge className="w-5 h-5 text-pink-500" />
                    Battery Status Details
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="p-4 bg-pink-500/5 border border-pink-500/20 rounded-lg">
                      <p className="text-xs text-muted-foreground mb-1">Total Cycles</p>
                      <p className="text-2xl font-bold text-pink-500">2,847</p>
                      <p className="text-xs text-muted-foreground mt-2">Life expectancy: 8,000 cycles</p>
                    </div>
                    <div className="p-4 bg-pink-500/5 border border-pink-500/20 rounded-lg">
                      <p className="text-xs text-muted-foreground mb-1">Capacity Remaining</p>
                      <p className="text-2xl font-bold text-pink-500">95.2%</p>
                      <p className="text-xs text-muted-foreground mt-2">Nominal: 100 Ah</p>
                    </div>
                    <div className="p-4 bg-pink-500/5 border border-pink-500/20 rounded-lg">
                      <p className="text-xs text-muted-foreground mb-1">Operating Hours</p>
                      <p className="text-2xl font-bold text-pink-500">12,456</p>
                      <p className="text-xs text-muted-foreground mt-2">Since installation</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* System Alerts */}
        <Card className="border-2 border-pink-500/20 hover:border-pink-500/50 hover:shadow-lg hover:shadow-pink-500/10 transition-all duration-300 mb-8 animate-in fade-in duration-700 delay-400">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-pink-500" />
              Battery Alerts & Warnings
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
                <div className="flex items-center gap-2 mb-1">
                  <CheckCircle2 className="w-4 h-4 text-green-500" />
                  <span className="font-medium text-sm">Temperature</span>
                </div>
                <p className="text-xs text-muted-foreground">32.0°C - Normal Range</p>
              </div>
              <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
                <div className="flex items-center gap-2 mb-1">
                  <CheckCircle2 className="w-4 h-4 text-green-500" />
                  <span className="font-medium text-sm">Cell Balance</span>
                </div>
                <p className="text-xs text-muted-foreground">Balanced - Max Δ: 0.02V</p>
              </div>
              <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
                <div className="flex items-center gap-2 mb-1">
                  <CheckCircle2 className="w-4 h-4 text-green-500" />
                  <span className="font-medium text-sm">Voltage</span>
                </div>
                <p className="text-xs text-muted-foreground">48.15V - Stable</p>
              </div>
              <div className="p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
                <div className="flex items-center gap-2 mb-1">
                  <AlertTriangle className="w-4 h-4 text-yellow-500" />
                  <span className="font-medium text-sm">Maintenance</span>
                </div>
                <p className="text-xs text-muted-foreground">Next: 5 months</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="p-6 bg-pink-500/5 border border-pink-500/20 rounded-lg flex flex-col md:flex-row items-center justify-between hover:bg-pink-500/10 hover:border-pink-500/40 transition-all duration-300 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-800">
          <div className="flex items-center gap-3 mb-4 md:mb-0">
            <Wifi className="w-5 h-5 text-pink-500 animate-pulse" />
            <div>
              <p className="text-sm font-medium">All Systems Operational</p>
              <p className="text-xs text-muted-foreground">Last updated: Real-time monitoring active</p>
            </div>
          </div>
          <Badge variant="secondary" className="bg-pink-500/10 text-pink-500 border-pink-500/30 animate-in zoom-in duration-500 delay-900">
            <span className="inline-block w-2 h-2 rounded-full bg-green-500 mr-2 animate-pulse"></span>
            Live Monitoring
          </Badge>
        </div>
      </div>
    </div>
  )
}
