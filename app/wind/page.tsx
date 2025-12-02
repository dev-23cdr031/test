'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Area, AreaChart } from 'recharts'
import { Wind, Zap, TrendingUp, Gauge, AlertCircle, Wifi, Activity, Cloud, Droplets } from "lucide-react"

interface AnimatedValues {
  efficiency: number
  generation: number
  windSpeed: number
  power: number
}

interface HourlyData {
  time: string
  production: number
  forecast: number
}

interface HourlyDetailedData {
  hour: string
  production: number
  windSpeed: number
}

interface TurbineData {
  name: string
  value: number
  kw: number
  status: string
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

export default function WindPage() {
  const [animatedValues, setAnimatedValues] = useState<AnimatedValues>({
    efficiency: 0,
    generation: 0,
    windSpeed: 0,
    power: 0,
  })

  const [chartAnimated, setChartAnimated] = useState(false)

  const hourlyData: HourlyData[] = [
    { time: '12-3 AM', production: 150, forecast: 160 },
    { time: '3-6 AM', production: 280, forecast: 290 },
    { time: '6-9 AM', production: 450, forecast: 460 },
    { time: '9-12 PM', production: 320, forecast: 330 },
    { time: '12-3 PM', production: 280, forecast: 290 },
    { time: '3-6 PM', production: 380, forecast: 390 },
    { time: '6-9 PM', production: 520, forecast: 530 },
    { time: '9-12 AM', production: 380, forecast: 390 },
  ]

  const hourlyDetailedData: HourlyDetailedData[] = [
    { hour: '12 AM', production: 120, windSpeed: 4.2 },
    { hour: '3 AM', production: 250, windSpeed: 5.8 },
    { hour: '6 AM', production: 380, windSpeed: 7.2 },
    { hour: '9 AM', production: 320, windSpeed: 6.5 },
    { hour: '12 PM', production: 280, windSpeed: 5.9 },
    { hour: '3 PM', production: 350, windSpeed: 6.8 },
    { hour: '6 PM', production: 480, windSpeed: 8.1 },
    { hour: '9 PM', production: 400, windSpeed: 7.5 },
  ]

  const turbineData: TurbineData[] = [
    { name: 'Turbine A', value: 28, kw: 380, status: 'Active' },
    { name: 'Turbine B', value: 24, kw: 325, status: 'Active' },
    { name: 'Turbine C', value: 26, kw: 350, status: 'Active' },
    { name: 'Turbine D', value: 22, kw: 295, status: 'Maintenance' },
  ]

  const predictionData: PredictionData[] = [
    { date: 'Jan 1', actual: 380, predicted: 390 },
    { date: 'Jan 2', actual: 420, predicted: 415 },
    { date: 'Jan 3', actual: 350, predicted: 360 },
    { date: 'Jan 4', actual: 480, predicted: 475 },
    { date: 'Jan 5', actual: 450, predicted: 455 },
    { date: 'Jan 6', actual: 410, predicted: 420 },
    { date: 'Jan 7', actual: 520, predicted: 515 },
  ]

  const forecastData: ForecastData[] = [
    { date: 'Jan 8', forecast: 490 },
    { date: 'Jan 9', forecast: 530 },
    { date: 'Jan 10', forecast: 550 },
    { date: 'Jan 11', forecast: 520 },
    { date: 'Jan 12', forecast: 480 },
    { date: 'Jan 13', forecast: 510 },
    { date: 'Jan 14', forecast: 560 },
  ]

  const weeklyTrendData: WeeklyTrendData[] = [
    { day: 'Monday', generation: 3200, consumption: 2800, surplus: 400 },
    { day: 'Tuesday', generation: 3600, consumption: 3000, surplus: 600 },
    { day: 'Wednesday', generation: 2900, consumption: 2700, surplus: 200 },
    { day: 'Thursday', generation: 4100, consumption: 3200, surplus: 900 },
    { day: 'Friday', generation: 3800, consumption: 2950, surplus: 850 },
    { day: 'Saturday', generation: 3400, consumption: 2600, surplus: 800 },
    { day: 'Sunday', generation: 3900, consumption: 2800, surplus: 1100 },
  ]

  const COLORS = ['#0ea5e9', '#06b6d4', '#10b981', '#f59e0b']

  useEffect(() => {
    const animationDuration = 1500
    const steps = 60
    const stepDuration = animationDuration / steps

    let currentStep = 0
    const interval = setInterval(() => {
      currentStep++
      const progress = currentStep / steps

      setAnimatedValues({
        efficiency: Math.floor(856 * progress) / 10,
        generation: Math.floor(835 * progress * 10) / 10,
        windSpeed: Math.floor(72 * progress) / 10,
        power: Math.floor(1350 * progress),
      })

      if (currentStep >= steps) {
        clearInterval(interval)
        setAnimatedValues({
          efficiency: 85.6,
          generation: 835,
          windSpeed: 7.2,
          power: 1350,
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
              <stop offset="0%" stopColor="#0ea5e9" />
              <stop offset="100%" stopColor="#06b6d4" />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <p className="text-2xl font-bold text-cyan-500">{value.toFixed(1)}</p>
            <p className="text-xs text-muted-foreground">%</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-cyan-500/5 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 animate-in fade-in slide-in-from-top-4 duration-700">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 rounded-lg bg-cyan-500/10 text-cyan-500 animate-in zoom-in duration-500">
              <Wind className="w-8 h-8 animate-spin" style={{ animationDuration: '6s' }} />
            </div>
            <div className="animate-in fade-in slide-in-from-left-4 duration-700 delay-100">
              <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-cyan-500 via-blue-400 to-cyan-500 bg-clip-text text-transparent">Wind Energy Management</h1>
              <p className="text-muted-foreground">Real-time turbine monitoring & wind forecasting</p>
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
          <Card className="border-2 border-cyan-500/20 hover:border-cyan-500/50 hover:shadow-lg hover:shadow-cyan-500/10 transition-all duration-300 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <CardContent className="p-6 flex flex-col items-center">
              <p className="text-sm text-muted-foreground mb-4">Today's Efficiency</p>
              <CircularEfficiency value={animatedValues.efficiency} />
              <p className="text-xs text-muted-foreground mt-4">Excellent</p>
            </CardContent>
          </Card>

          {/* Current Generation */}
          <Card className="border-2 border-cyan-500/20 hover:border-cyan-500/50 hover:shadow-lg hover:shadow-cyan-500/10 transition-all duration-300 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Current Generation</p>
                  <p className="text-3xl font-bold text-cyan-500">{animatedValues.generation.toFixed(1)} <span className="text-lg">kW</span></p>
                </div>
                <div className="p-3 rounded-lg bg-cyan-500/10 text-cyan-500">
                  <Zap className="w-6 h-6" />
                </div>
              </div>
              <div className="w-full bg-secondary rounded-full h-1 overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-cyan-500 to-blue-400 transition-all duration-1000"
                  style={{ width: chartAnimated ? '85%' : '0%' }}
                ></div>
              </div>
            </CardContent>
          </Card>

          {/* Wind Speed */}
          <Card className="border-2 border-cyan-500/20 hover:border-cyan-500/50 hover:shadow-lg hover:shadow-cyan-500/10 transition-all duration-300 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Wind Speed</p>
                  <p className="text-3xl font-bold text-cyan-500">{animatedValues.windSpeed.toFixed(1)}<span className="text-lg">m/s</span></p>
                </div>
                <div className="p-3 rounded-lg bg-cyan-500/10 text-cyan-500">
                  <Wind className="w-6 h-6" />
                </div>
              </div>
              <div className="w-full bg-secondary rounded-full h-1 overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-cyan-500 to-blue-400 transition-all duration-1000"
                  style={{ width: chartAnimated ? '75%' : '0%' }}
                ></div>
              </div>
            </CardContent>
          </Card>

          {/* Total Power Output */}
          <Card className="border-2 border-cyan-500/20 hover:border-cyan-500/50 hover:shadow-lg hover:shadow-cyan-500/10 transition-all duration-300 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Total Power Output</p>
                  <p className="text-3xl font-bold text-cyan-500">{animatedValues.power.toFixed(0)} <span className="text-lg">W</span></p>
                </div>
                <div className="p-3 rounded-lg bg-cyan-500/10 text-cyan-500">
                  <Activity className="w-6 h-6" />
                </div>
              </div>
              <div className="w-full bg-secondary rounded-full h-1 overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-cyan-500 to-blue-400 transition-all duration-1000"
                  style={{ width: chartAnimated ? '95%' : '0%' }}
                ></div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Charts Section */}
        <Tabs defaultValue="today" className="mb-8 animate-in fade-in duration-700 delay-400">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="today">Today's Production</TabsTrigger>
            <TabsTrigger value="turbine">Turbine Status</TabsTrigger>
            <TabsTrigger value="prediction">Predictions</TabsTrigger>
            <TabsTrigger value="forecast">7-Day Forecast</TabsTrigger>
          </TabsList>

          {/* Today's Production Tab */}
          <TabsContent value="today" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Hourly Production */}
              <Card className="border-2 border-cyan-500/20 hover:border-cyan-500/50 hover:shadow-lg hover:shadow-cyan-500/10 transition-all duration-300">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Activity className="w-5 h-5 text-cyan-500" />
                    Hourly Wind Production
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
                      <Bar dataKey="production" fill="#0ea5e9" name="Actual (kWh)" radius={[8, 8, 0, 0]} />
                      <Bar dataKey="forecast" fill="#06b6d4" name="Forecast (kWh)" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Detailed Hourly */}
              <Card className="border-2 border-cyan-500/20 hover:border-cyan-500/50 hover:shadow-lg hover:shadow-cyan-500/10 transition-all duration-300">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-cyan-500" />
                    Wind Speed vs Production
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
                      <Line yAxisId="left" type="monotone" dataKey="production" stroke="#0ea5e9" name="Production (kW)" strokeWidth={2} />
                      <Line yAxisId="right" type="monotone" dataKey="windSpeed" stroke="#06b6d4" name="Wind Speed (m/s)" strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Turbine Status Tab */}
          <TabsContent value="turbine" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Pie Chart */}
              <Card className="border-2 border-cyan-500/20 hover:border-cyan-500/50 hover:shadow-lg hover:shadow-cyan-500/10 transition-all duration-300">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Gauge className="w-5 h-5 text-cyan-500" />
                    Turbine Contribution
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex justify-center">
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={turbineData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={(entry) => `${entry.name} ${entry.value}%`}
                        outerRadius={100}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {turbineData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--color-background))', border: '1px solid hsl(var(--color-border))' }} />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Turbine Details */}
              <Card className="border-2 border-cyan-500/20 hover:border-cyan-500/50 hover:shadow-lg hover:shadow-cyan-500/10 transition-all duration-300">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Wind className="w-5 h-5 text-cyan-500" />
                    Turbine Wise Energy Output
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {turbineData.map((turbine, idx) => (
                      <div key={turbine.name} className="space-y-2 animate-in fade-in duration-500" style={{ animationDelay: `${idx * 100}ms` }}>
                        <div className="flex justify-between items-center">
                          <div className="flex items-center gap-2">
                            <span className="font-medium">{turbine.name}</span>
                            <Badge variant={turbine.status === 'Active' ? 'default' : 'secondary'} className={turbine.status === 'Active' ? 'bg-green-500/20 text-green-600' : 'bg-yellow-500/20 text-yellow-600'}>
                              {turbine.status}
                            </Badge>
                          </div>
                          <span className="text-cyan-500 font-semibold">{turbine.kw} kW</span>
                        </div>
                        <div className="w-full bg-secondary rounded-full h-3 overflow-hidden">
                          <div 
                            className="h-full transition-all duration-1000"
                            style={{ 
                              width: `${(turbine.value / 28) * 100}%`,
                              background: `linear-gradient(to right, ${COLORS[idx]}, ${COLORS[idx]}80)`
                            }}
                          ></div>
                        </div>
                        <div className="flex justify-between text-xs text-muted-foreground">
                          <span>{turbine.value}% of max</span>
                          <span>{((turbine.kw / 1350) * 100).toFixed(1)}% of total</span>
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
              <Card className="border-2 border-cyan-500/20 hover:border-cyan-500/50 hover:shadow-lg hover:shadow-cyan-500/10 transition-all duration-300">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-cyan-500" />
                    7-Day Production Prediction vs Actual
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={350}>
                    <AreaChart data={predictionData}>
                      <defs>
                        <linearGradient id="colorActual" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
                        </linearGradient>
                        <linearGradient id="colorPredicted" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--color-border))" />
                      <XAxis dataKey="date" stroke="hsl(var(--color-muted-foreground))" />
                      <YAxis stroke="hsl(var(--color-muted-foreground))" />
                      <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--color-background))', border: '1px solid hsl(var(--color-border))' }} />
                      <Legend />
                      <Area type="monotone" dataKey="actual" stroke="#0ea5e9" strokeWidth={2} fillOpacity={1} fill="url(#colorActual)" name="Actual Production (kW)" />
                      <Area type="monotone" dataKey="predicted" stroke="#06b6d4" strokeWidth={2} fillOpacity={1} fill="url(#colorPredicted)" name="Predicted Production (kW)" />
                    </AreaChart>
                  </ResponsiveContainer>
                  <div className="mt-4 p-4 bg-cyan-500/5 border border-cyan-500/20 rounded-lg">
                    <p className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse"></span>
                      Model Accuracy
                    </p>
                    <p className="text-xs text-muted-foreground">Mean Absolute Percentage Error (MAPE): 3.2%</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Forecast Tab */}
          <TabsContent value="forecast" className="space-y-6">
            <div className="grid grid-cols-1 gap-6">
              <Card className="border-2 border-cyan-500/20 hover:border-cyan-500/50 hover:shadow-lg hover:shadow-cyan-500/10 transition-all duration-300">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Cloud className="w-5 h-5 text-cyan-500" />
                    7-Day Wind Forecast & Energy Generation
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
                      <Bar dataKey="forecast" fill="#0ea5e9" name="Forecasted Generation (kW)" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                  <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="p-4 bg-cyan-500/5 border border-cyan-500/20 rounded-lg">
                      <p className="text-xs text-muted-foreground mb-1">Average Forecast</p>
                      <p className="text-2xl font-bold text-cyan-500">520 kW</p>
                    </div>
                    <div className="p-4 bg-blue-400/5 border border-blue-400/20 rounded-lg">
                      <p className="text-xs text-muted-foreground mb-1">Peak Forecast</p>
                      <p className="text-2xl font-bold text-blue-400">560 kW</p>
                    </div>
                    <div className="p-4 bg-green-500/5 border border-green-500/20 rounded-lg">
                      <p className="text-xs text-muted-foreground mb-1">Confidence</p>
                      <p className="text-2xl font-bold text-green-500">92%</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* Weekly Trend */}
        <Card className="border-2 border-cyan-500/20 hover:border-cyan-500/50 hover:shadow-lg hover:shadow-cyan-500/10 transition-all duration-300 mb-8 animate-in fade-in duration-700 delay-400">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="w-5 h-5 text-cyan-500" />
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
                <Area type="monotone" dataKey="generation" stroke="#0ea5e9" fill="#0ea5e9" fillOpacity={0.3} name="Generation (kWh)" />
                <Area type="monotone" dataKey="consumption" stroke="#06b6d4" fill="#06b6d4" fillOpacity={0.3} name="Consumption (kWh)" />
                <Area type="monotone" dataKey="surplus" stroke="#10b981" fill="#10b981" fillOpacity={0.3} name="Surplus (kWh)" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="p-6 bg-cyan-500/5 border border-cyan-500/20 rounded-lg flex flex-col md:flex-row items-center justify-between hover:bg-cyan-500/10 hover:border-cyan-500/40 transition-all duration-300 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-800">
          <div className="flex items-center gap-3 mb-4 md:mb-0">
            <Wifi className="w-5 h-5 text-cyan-500 animate-pulse" />
            <div>
              <p className="text-sm font-medium">All Systems Operational</p>
              <p className="text-xs text-muted-foreground">Last updated: 2 minutes ago</p>
            </div>
          </div>
          <Badge variant="secondary" className="bg-cyan-500/10 text-cyan-500 border-cyan-500/30 animate-in zoom-in duration-500 delay-900">
            <span className="inline-block w-2 h-2 rounded-full bg-green-500 mr-2 animate-pulse"></span>
            Live Monitoring
          </Badge>
        </div>
      </div>
    </div>
  )
}
