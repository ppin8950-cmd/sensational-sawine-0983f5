"use client"

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine, Legend } from "recharts"
import { STANDARD_VALUES, ParameterKey } from "@/lib/types"

interface ChartDataPoint {
  date: string
  fullDate: string
  location: string
  temperature: number
  humidity: number
  airflow: number
  lighting: number
  noise: number
  pm10: number
  pm25: number
}

interface AirQualityChartProps {
  data: ChartDataPoint[]
  parameter: ParameterKey
}

export function AirQualityChart({ data, parameter }: AirQualityChartProps) {
  const standard = STANDARD_VALUES[parameter]
  
  // Colors computed in JS for Recharts
  const primaryColor = "#0d9488" // teal-600
  const minLineColor = "#f59e0b" // amber-500
  const maxLineColor = "#ef4444" // red-500

  if (data.length === 0) {
    return (
      <div className="flex items-center justify-center h-[400px] text-muted-foreground">
        Belum ada data untuk ditampilkan
      </div>
    )
  }

  return (
    <div className="h-[400px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={data}
          margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
        >
          <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
          <XAxis 
            dataKey="date" 
            tick={{ fontSize: 12 }}
            className="text-muted-foreground"
          />
          <YAxis 
            tick={{ fontSize: 12 }}
            className="text-muted-foreground"
            label={{ 
              value: standard.unit, 
              angle: -90, 
              position: "insideLeft",
              style: { fontSize: 12 }
            }}
          />
          <Tooltip
            content={({ active, payload }) => {
              if (!active || !payload || payload.length === 0) return null
              const item = payload[0].payload as ChartDataPoint
              const value = item[parameter]
              const isWithinRange = value >= standard.min && value <= standard.max

              return (
                <div className="bg-card border rounded-lg shadow-lg p-3 min-w-[200px]">
                  <p className="font-semibold text-sm">{item.fullDate}</p>
                  <p className="text-xs text-muted-foreground mb-2">{item.location}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">{standard.name}:</span>
                    <span className={`font-semibold ${isWithinRange ? "text-green-600" : "text-red-600"}`}>
                      {value} {standard.unit}
                    </span>
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">
                    Standar: {standard.min} - {standard.max} {standard.unit}
                  </div>
                </div>
              )
            }}
          />
          <Legend 
            verticalAlign="top" 
            height={36}
            formatter={(value) => {
              if (value === parameter) return standard.name
              if (value === "min") return `Batas Min (${standard.min})`
              if (value === "max") return `Batas Max (${standard.max})`
              return value
            }}
          />
          
          {/* Min Reference Line */}
          <ReferenceLine 
            y={standard.min} 
            stroke={minLineColor}
            strokeDasharray="5 5"
            label={{ 
              value: `Min: ${standard.min}`, 
              position: "right",
              fill: minLineColor,
              fontSize: 11
            }}
          />
          
          {/* Max Reference Line */}
          <ReferenceLine 
            y={standard.max} 
            stroke={maxLineColor}
            strokeDasharray="5 5"
            label={{ 
              value: `Max: ${standard.max}`, 
              position: "right",
              fill: maxLineColor,
              fontSize: 11
            }}
          />
          
          {/* Data Line */}
          <Line
            type="monotone"
            dataKey={parameter}
            stroke={primaryColor}
            strokeWidth={2}
            dot={{ fill: primaryColor, strokeWidth: 2, r: 4 }}
            activeDot={{ r: 6, strokeWidth: 2 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
