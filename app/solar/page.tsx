'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Area, AreaChart } from 'recharts'
import { Sun, Zap, TrendingUp, Gauge, AlertCircle, Wifi, Activity, Cloud, Wind } from "lucide-react"

interface AnimatedValues {
  efficiency: number
  generation: number
  temperature: number
  irradiance: number
}

interface HourlyData {
  time: string
  production: number
  forecast: number
}

interface HourlyDetailedData {
  hour: string
  production: number
  temperature: number
}

interface BuildingData {
  name: string
  value: number
  kw: number
}

interface PredictionData {
  date: string
  actual: number
  predicted: number
}

interface ForecastData {
  date: string
  forecast: number
}

interface WeeklyTrendData {
  day: string
  generation: number
  consumption: number
  surplus: number
}

export default function SolarPage() {
  const [animatedValues, setAnimatedValues] = useState<AnimatedValues>({
    efficiency: 0,
    generation: 0,
    temperature: 0,
    irradiance: 0,
  })

  const [chartAnimated, setChartAnimated] = useState(false)

  const hourlyData: HourlyData[] = [
    { time: '6-9 AM', production: 180, forecast: 200 },
    { time: '9-12 PM', production: 680, forecast: 700 },
    { time: '12-3 PM', production: 720, forecast: 750 },
    { time: '3-6 PM', production: 340, forecast: 350 },
  ]

  const hourlyDetailedData: HourlyDetailedData[] = [
    { hour: '6 AM', production: 45, temperature: 22 },
    { hour: '8 AM', production: 135, temperature: 24 },
    { hour: '10 AM', production: 320, temperature: 26 },
    { hour: '12 PM', production: 450, temperature: 28 },
    { hour: '2 PM', production: 480, temperature: 30 },
    { hour: '4 PM', production: 340, temperature: 28 },
    { hour: '6 PM', production: 120, temperature: 25 },
  ]

  const buildingData: BuildingData[] = [
    { name: 'Engineering Block', value: 40, kw: 340 },
    { name: 'Admin Building', value: 25, kw: 210 },
    { name: 'Library', value: 20, kw: 165 },
    { name: 'Science Block', value: 15, kw: 125 },
  ]

  const predictionData: PredictionData[] = [
    { date: 'Jan 1', actual: 400, predicted: 410 },
    { date: 'Jan 2', actual: 420, predicted: 425 },
    { date: 'Jan 3', actual: 380, predicted: 385 },
    { date: 'Jan 4', actual: 450, predicted: 455 },
    { date: 'Jan 5', actual: 470, predicted: 468 },
    { date: 'Jan 6', actual: 440, predicted: 442 },
    { date: 'Jan 7', actual: 480, predicted: 485 },
  ]

  const forecastData: ForecastData[] = [
    { date: 'Jan 8', forecast: 490 },
    { date: 'Jan 9', forecast: 510 },
    { date: 'Jan 10', forecast: 520 },
    { date: 'Jan 11', forecast: 505 },
    { date: 'Jan 12', forecast: 530 },
    { date: 'Jan 13', forecast: 545 },
    { date: 'Jan 14', forecast: 525 },
  ]

  const weeklyTrendData: WeeklyTrendData[] = [
    { day: 'Monday', generation: 4200, consumption: 3800, surplus: 400 },
    { day: 'Tuesday', generation: 4500, consumption: 3900, surplus: 600 },
    { day: 'Wednesday', generation: 4100, consumption: 3700, surplus: 400 },
    { day: 'Thursday', generation: 4800, consumption: 4000, surplus: 800 },
    { day: 'Friday', generation: 4600, consumption: 3850, surplus: 750 },
    { day: 'Saturday', generation: 4300, consumption: 3600, surplus: 700 },
    { day: 'Sunday', generation: 4400, consumption: 3700, surplus: 700 },
  ]

  const COLORS = ['#10b981', '#34d399', '#6ee7b7', '#a7f3d0']

  useEffect(() => {
    const animationDuration = 1500
    const steps = 60
    const stepDuration = animationDuration / steps

    let currentStep = 0
    const interval = setInterval(() => {
      currentStep++
      const progress = currentStep / steps

      setAnimatedValues({
        efficiency: Math.floor(873 * progress) / 10,
        generation: Math.floor(847.5 * progress * 10) / 10,
        temperature: Math.floor(28 * progress),
        irradiance: Math.floor(850 * progress),
      })

      if (currentStep >= steps) {
        clearInterval(interval)
        setAnimatedValues({
          efficiency: 87.3,
          generation: 847.5,
          temperature: 28,
          irradiance: 850,
        })
      }
    }, stepDuration)

    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const timer = setTimeout(() => setChartAnimated(true), 300)
    return () => clearTimeout(timer)
  }, [])

  const CircularEfficiency = ({ value }: { value: number }) => {
    const radius = 45
    const circumference = 2 * Math.PI * radius
    const strokeDashoffset = circumference - (value / 100) * circumference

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
            stroke="url(#gradient)"
            strokeWidth="8"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className="transition-all duration-1000"
          />
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="hsl(var(--color-primary))" />
              <stop offset="100%" stopColor="hsl(var(--color-accent))" />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <p className="text-2xl font-bold text-primary">{value.toFixed(1)}</p>
            <p className="text-xs text-muted-foreground">%</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 animate-in fade-in slide-in-from-top-4 duration-700">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 rounded-lg bg-primary/10 text-primary animate-in zoom-in duration-500">
              <Sun className="w-8 h-8 animate-spin" style={{ animationDuration: '8s' }} />
            </div>
            <div className="animate-in fade-in slide-in-from-left-4 duration-700 delay-100">
              <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">Solar Energy Management</h1>
              <p className="text-muted-foreground">Real-time monitoring & predictive analytics</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
            <span className="text-sm text-muted-foreground">System Status: <span className="text-green-500 font-semibold">Online</span></span>
          </div>
        </div>

        {/* Key Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Today's Efficiency */}
          <Card className="border-2 border-primary/20 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <CardContent className="p-6 flex flex-col items-center">
              <p className="text-sm text-muted-foreground mb-4">Today's Efficiency</p>
              <CircularEfficiency value={animatedValues.efficiency} />
              <p className="text-xs text-muted-foreground mt-4">Excellent</p>
            </CardContent>
          </Card>

          {/* Current Generation */}
          <Card className="border-2 border-primary/20 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Current Generation</p>
                  <p className="text-3xl font-bold text-primary">{animatedValues.generation.toFixed(1)} <span className="text-lg">kW</span></p>
                </div>
                <div className="p-3 rounded-lg bg-primary/10 text-primary">
                  <Zap className="w-6 h-6" />
                </div>
              </div>
              <div className="w-full bg-secondary rounded-full h-1 overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-1000"
                  style={{ width: chartAnimated ? '85%' : '0%' }}
                ></div>
              </div>
            </CardContent>
          </Card>

          {/* Panel Temperature */}
          <Card className="border-2 border-primary/20 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Panel Temperature</p>
                  <p className="text-3xl font-bold text-primary">{animatedValues.temperature}<span className="text-lg">°C</span></p>
                </div>
                <div className="p-3 rounded-lg bg-primary/10 text-primary">
                  <Cloud className="w-6 h-6" />
                </div>
              </div>
              <div className="w-full bg-secondary rounded-full h-1 overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-1000"
                  style={{ width: chartAnimated ? '70%' : '0%' }}
                ></div>
              </div>
            </CardContent>
          </Card>

          {/* Solar Irradiance */}
          <Card className="border-2 border-primary/20 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Solar Irradiance</p>
                  <p className="text-3xl font-bold text-primary">{animatedValues.irradiance.toFixed(0)} <span className="text-lg">W/m²</span></p>
                </div>
                <div className="p-3 rounded-lg bg-primary/10 text-primary">
                  <Wind className="w-6 h-6" />
                </div>
              </div>
              <div className="w-full bg-secondary rounded-full h-1 overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-1000"
                  style={{ width: chartAnimated ? '90%' : '0%' }}
                ></div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Charts Section */}
        <Tabs defaultValue="today" className="mb-8 animate-in fade-in duration-700 delay-400">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="today">Today's Production</TabsTrigger>
            <TabsTrigger value="building">Building Wise</TabsTrigger>
            <TabsTrigger value="prediction">Predictions</TabsTrigger>
            <TabsTrigger value="forecast">7-Day Forecast</TabsTrigger>
          </TabsList>

          {/* Today's Production Tab */}
          <TabsContent value="today" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Hourly Production */}
              <Card className="border-2 border-primary/20 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Activity className="w-5 h-5 text-primary" />
                    Hourly Solar Production
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={hourlyData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--color-border))" />
                      <XAxis dataKey="time" stroke="hsl(var(--color-muted-foreground))" />
                      <YAxis stroke="hsl(var(--color-muted-foreground))" />
                      <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--color-background))', border: '1px solid hsl(var(--color-border))' }} />
                      <Legend />
                      <Bar dataKey="production" fill="#10b981" name="Actual (kWh)" />
                      <Bar dataKey="forecast" fill="#34d399" name="Forecast (kWh)" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Detailed Hourly */}
              <Card className="border-2 border-primary/20 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-primary" />
                    Detailed Hour View
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={hourlyDetailedData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--color-border))" />
                      <XAxis dataKey="hour" stroke="hsl(var(--color-muted-foreground))" />
                      <YAxis yAxisId="left" stroke="hsl(var(--color-muted-foreground))" />
                      <YAxis yAxisId="right" orientation="right" stroke="hsl(var(--color-muted-foreground))" />
                      <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--color-background))', border: '1px solid hsl(var(--color-border))' }} />
                      <Legend />
                      <Line yAxisId="left" type="monotone" dataKey="production" stroke="#10b981" name="Production (kW)" strokeWidth={2} />
                      <Line yAxisId="right" type="monotone" dataKey="temperature" stroke="#34d399" name="Temperature (°C)" strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Building-wise Tab */}
          <TabsContent value="building" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Pie Chart */}
              <Card className="border-2 border-primary/20 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Gauge className="w-5 h-5 text-primary" />
                    Building-wise Solar Contribution
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex justify-center">
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={buildingData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={(entry) => `${entry.name} ${entry.value}%`}
                        outerRadius={100}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {buildingData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--color-background))', border: '1px solid hsl(var(--color-border))' }} />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Building Details */}
              <Card className="border-2 border-primary/20 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Activity className="w-5 h-5 text-primary" />
                    Building Wise Energy Output
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {buildingData.map((building, idx) => (
                      <div key={building.name} className="space-y-2 animate-in fade-in duration-500" style={{ animationDelay: `${idx * 100}ms` }}>
                        <div className="flex justify-between items-center">
                          <span className="font-medium">{building.name}</span>
                          <span className="text-primary font-semibold">{building.kw} kW</span>
                        </div>
                        <div className="w-full bg-secondary rounded-full h-3 overflow-hidden">
                          <div 
                            className="h-full bg-gradient-to-r transition-all duration-1000"
                            style={{ 
                              width: `${(building.value / 40) * 100}%`,
                              background: `linear-gradient(to right, ${COLORS[idx]}, ${COLORS[idx]}80)`
                            }}
                          ></div>
                        </div>
                        <div className="flex justify-between text-xs text-muted-foreground">
                          <span>{building.value}% of total</span>
                          <span>{((building.kw / 840) * 100).toFixed(1)}% capacity</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Predictions Tab */}
          <TabsContent value="prediction" className="space-y-6">
            <div className="grid grid-cols-1 gap-6">
              <Card className="border-2 border-primary/20 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-primary" />
                    7-Day Production Prediction vs Actual
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={350}>
                    <AreaChart data={predictionData}>
                      <defs>
                        <linearGradient id="colorActual" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                        </linearGradient>
                        <linearGradient id="colorPredicted" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#34d399" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#34d399" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--color-border))" />
                      <XAxis dataKey="date" stroke="hsl(var(--color-muted-foreground))" />
                      <YAxis stroke="hsl(var(--color-muted-foreground))" />
                      <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--color-background))', border: '1px solid hsl(var(--color-border))' }} />
                      <Legend />
                      <Area type="monotone" dataKey="actual" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#colorActual)" name="Actual Production (kW)" />
                      <Area type="monotone" dataKey="predicted" stroke="#34d399" strokeWidth={2} fillOpacity={1} fill="url(#colorPredicted)" name="Predicted Production (kW)" />
                    </AreaChart>
                  </ResponsiveContainer>
                  <div className="mt-4 p-4 bg-primary/5 border border-primary/20 rounded-lg">
                    <p className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                      Model Accuracy
                    </p>
                    <p className="text-xs text-muted-foreground">Mean Absolute Percentage Error (MAPE): 2.3%</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Forecast Tab */}
          <TabsContent value="forecast" className="space-y-6">
            <div className="grid grid-cols-1 gap-6">
              <Card className="border-2 border-primary/20 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Cloud className="w-5 h-5 text-primary" />
                    7-Day Weather Forecast & Energy Generation
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={350}>
                    <BarChart data={forecastData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--color-border))" />
                      <XAxis dataKey="date" stroke="hsl(var(--color-muted-foreground))" />
                      <YAxis stroke="hsl(var(--color-muted-foreground))" />
                      <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--color-background))', border: '1px solid hsl(var(--color-border))' }} />
                      <Legend />
                      <Bar dataKey="forecast" fill="#10b981" name="Forecasted Generation (kW)" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                  <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="p-4 bg-primary/5 border border-primary/20 rounded-lg">
                      <p className="text-xs text-muted-foreground mb-1">Average Forecast</p>
                      <p className="text-2xl font-bold text-primary">520 kW</p>
                    </div>
                    <div className="p-4 bg-accent/5 border border-accent/20 rounded-lg">
                      <p className="text-xs text-muted-foreground mb-1">Peak Forecast</p>
                      <p className="text-2xl font-bold text-accent">545 kW</p>
                    </div>
                    <div className="p-4 bg-green-500/5 border border-green-500/20 rounded-lg">
                      <p className="text-xs text-muted-foreground mb-1">Confidence</p>
                      <p className="text-2xl font-bold text-green-500">94%</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* Weekly Trend */}
        <Card className="border-2 border-primary/20 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 mb-8 animate-in fade-in duration-700 delay-400">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="w-5 h-5 text-primary" />
              Weekly Trend Analysis
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={350}>
              <AreaChart data={weeklyTrendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--color-border))" />
                <XAxis dataKey="day" stroke="hsl(var(--color-muted-foreground))" />
                <YAxis stroke="hsl(var(--color-muted-foreground))" />
                <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--color-background))', border: '1px solid hsl(var(--color-border))' }} />
                <Legend />
                <Area type="monotone" dataKey="generation" stroke="#10b981" fill="#10b981" fillOpacity={0.3} name="Generation (kWh)" />
                <Area type="monotone" dataKey="consumption" stroke="#34d399" fill="#34d399" fillOpacity={0.3} name="Consumption (kWh)" />
                <Area type="monotone" dataKey="surplus" stroke="#6ee7b7" fill="#6ee7b7" fillOpacity={0.3} name="Surplus (kWh)" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="p-6 bg-primary/5 border border-primary/20 rounded-lg flex flex-col md:flex-row items-center justify-between hover:bg-primary/10 hover:border-primary/40 transition-all duration-300 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-800">
          <div className="flex items-center gap-3 mb-4 md:mb-0">
            <Wifi className="w-5 h-5 text-primary animate-pulse" />
            <div>
              <p className="text-sm font-medium">All Systems Operational</p>
              <p className="text-xs text-muted-foreground">Last updated: 2 minutes ago</p>
            </div>
          </div>
          <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/30 animate-in zoom-in duration-500 delay-900">
            <span className="inline-block w-2 h-2 rounded-full bg-green-500 mr-2 animate-pulse"></span>
            Live Monitoring
          </Badge>
        </div>
      </div>
    </div>
  )
}
