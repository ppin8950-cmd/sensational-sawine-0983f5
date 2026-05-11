export interface AirQualityRecord {
  id: string
  user_id: string
  location: string
  temperature: number // Celsius
  humidity: number // Percentage
  airflow: number // m/s
  lighting: number // Lux
  noise: number // dB
  pm10: number // µg/m³
  pm25: number // µg/m³
  notes?: string
  created_at: string
  updated_at: string
}

export interface AirQualityFormData {
  location: string
  temperature: number
  humidity: number
  airflow: number
  lighting: number
  noise: number
  pm10: number
  pm25: number
  notes?: string
}

// Indonesian Standard Values (Permenkes/SNI)
export const STANDARD_VALUES = {
  temperature: { min: 18, max: 30, unit: '°C', name: 'Suhu Udara' },
  humidity: { min: 40, max: 60, unit: '%', name: 'Kelembapan' },
  airflow: { min: 0.15, max: 0.25, unit: 'm/s', name: 'Kecepatan Aliran Udara' },
  lighting: { min: 100, max: 500, unit: 'Lux', name: 'Pencahayaan' },
  noise: { min: 0, max: 85, unit: 'dB', name: 'Kebisingan' },
  pm10: { min: 0, max: 150, unit: 'µg/m³', name: 'Partikulat PM₁₀' },
  pm25: { min: 0, max: 65, unit: 'µg/m³', name: 'Partikulat PM₂.₅' },
} as const

export type ParameterKey = keyof typeof STANDARD_VALUES

export interface ParameterStatus {
  parameter: string
  value: number
  unit: string
  status: 'good' | 'warning' | 'danger'
  message: string
}

export function checkParameterStatus(key: ParameterKey, value: number): ParameterStatus {
  const standard = STANDARD_VALUES[key]
  let status: 'good' | 'warning' | 'danger' = 'good'
  let message = 'Memenuhi syarat'

  if (key === 'noise' || key === 'pm10' || key === 'pm25') {
    // For these parameters, only max matters
    if (value > standard.max) {
      status = 'danger'
      message = `Melebihi batas maksimal (${standard.max} ${standard.unit})`
    } else if (value > standard.max * 0.8) {
      status = 'warning'
      message = `Mendekati batas maksimal`
    }
  } else {
    // For temperature, humidity, airflow, lighting - check both min and max
    if (value < standard.min) {
      status = 'danger'
      message = `Di bawah batas minimal (${standard.min} ${standard.unit})`
    } else if (value > standard.max) {
      status = 'danger'
      message = `Melebihi batas maksimal (${standard.max} ${standard.unit})`
    } else if (value < standard.min * 1.1 || value > standard.max * 0.9) {
      status = 'warning'
      message = `Mendekati batas`
    }
  }

  return {
    parameter: standard.name,
    value,
    unit: standard.unit,
    status,
    message,
  }
}

export function getOverallStatus(record: AirQualityRecord): 'good' | 'warning' | 'danger' {
  const parameters: ParameterKey[] = ['temperature', 'humidity', 'airflow', 'lighting', 'noise', 'pm10', 'pm25']
  
  let hasDanger = false
  let hasWarning = false

  for (const key of parameters) {
    const status = checkParameterStatus(key, record[key])
    if (status.status === 'danger') hasDanger = true
    if (status.status === 'warning') hasWarning = true
  }

  if (hasDanger) return 'danger'
  if (hasWarning) return 'warning'
  return 'good'
}

export function getRecommendations(record: AirQualityRecord): string[] {
  const recommendations: string[] = []
  const parameters: ParameterKey[] = ['temperature', 'humidity', 'airflow', 'lighting', 'noise', 'pm10', 'pm25']

  for (const key of parameters) {
    const status = checkParameterStatus(key, record[key])
    if (status.status !== 'good') {
      recommendations.push(getRecommendation(key, record[key]))
    }
  }

  if (recommendations.length === 0) {
    recommendations.push('Semua parameter dalam kondisi baik. Pertahankan kondisi ini.')
  }

  return recommendations
}

function getRecommendation(key: ParameterKey, value: number): string {
  const standard = STANDARD_VALUES[key]
  
  const recommendationMap: Record<ParameterKey, { low: string; high: string }> = {
    temperature: {
      low: 'Tingkatkan suhu ruangan dengan menyalakan pemanas atau mengurangi ventilasi AC.',
      high: 'Turunkan suhu ruangan dengan menyalakan AC atau meningkatkan sirkulasi udara.',
    },
    humidity: {
      low: 'Tingkatkan kelembapan dengan menggunakan humidifier atau tanaman indoor.',
      high: 'Kurangi kelembapan dengan menggunakan dehumidifier atau meningkatkan ventilasi.',
    },
    airflow: {
      low: 'Tingkatkan sirkulasi udara dengan membuka ventilasi atau menggunakan kipas angin.',
      high: 'Kurangi aliran udara yang berlebihan dengan menyesuaikan ventilasi.',
    },
    lighting: {
      low: 'Tingkatkan pencahayaan dengan menambah lampu atau membuka tirai jendela.',
      high: 'Kurangi pencahayaan yang berlebihan dengan memasang tirai atau meredupkan lampu.',
    },
    noise: {
      low: 'Kebisingan dalam batas normal.',
      high: 'Kurangi sumber kebisingan, pasang peredam suara, atau gunakan APD telinga.',
    },
    pm10: {
      low: 'Partikulat PM10 dalam batas normal.',
      high: 'Tingkatkan filtrasi udara, bersihkan area secara rutin, dan gunakan masker jika diperlukan.',
    },
    pm25: {
      low: 'Partikulat PM2.5 dalam batas normal.',
      high: 'Tingkatkan filtrasi udara dengan HEPA filter, kurangi sumber polusi, dan tingkatkan ventilasi.',
    },
  }

  if (key === 'noise' || key === 'pm10' || key === 'pm25') {
    return value > standard.max ? recommendationMap[key].high : recommendationMap[key].low
  }

  return value < standard.min ? recommendationMap[key].low : recommendationMap[key].high
}

export function generateRandomPassword(length: number = 12): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789!@#$%'
  let password = ''
  for (let i = 0; i < length; i++) {
    password += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return password
}
