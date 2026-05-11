"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { 
  X, 
  Download, 
  MapPin, 
  Calendar, 
  CheckCircle2, 
  AlertTriangle, 
  XCircle,
  Thermometer,
  Droplets,
  Wind,
  Sun,
  Volume2,
  CloudFog,
  Lightbulb
} from "lucide-react"
import { AirQualityRecord, getOverallStatus, checkParameterStatus, STANDARD_VALUES, ParameterKey } from "@/lib/types"

interface RecordDetailModalProps {
  record: AirQualityRecord
  recommendations: string[]
  onClose: () => void
  onExportPDF: () => void
}

const parameterIcons: Record<ParameterKey, typeof Thermometer> = {
  temperature: Thermometer,
  humidity: Droplets,
  airflow: Wind,
  lighting: Sun,
  noise: Volume2,
  pm10: CloudFog,
  pm25: CloudFog,
}

export function RecordDetailModal({ record, recommendations, onClose, onExportPDF }: RecordDetailModalProps) {
  const status = getOverallStatus(record)
  
  const statusConfig = {
    good: { 
      label: "Memenuhi Syarat", 
      color: "bg-green-100 text-green-700 border-green-200", 
      icon: CheckCircle2,
      bgColor: "bg-green-50"
    },
    warning: { 
      label: "Perlu Perhatian", 
      color: "bg-yellow-100 text-yellow-700 border-yellow-200", 
      icon: AlertTriangle,
      bgColor: "bg-yellow-50"
    },
    danger: { 
      label: "Tidak Memenuhi Syarat", 
      color: "bg-red-100 text-red-700 border-red-200", 
      icon: XCircle,
      bgColor: "bg-red-50"
    },
  }

  const config = statusConfig[status]
  const StatusIcon = config.icon

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative bg-background rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className={`sticky top-0 ${config.bgColor} border-b p-4 sm:p-6`}>
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${config.color}`}>
                <StatusIcon className="h-6 w-6" />
              </div>
              <div>
                <h2 className="text-xl font-bold">Detail Pengukuran</h2>
                <span className={`inline-flex items-center gap-1 mt-1 px-3 py-1 rounded-full text-sm font-medium ${config.color}`}>
                  {config.label}
                </span>
              </div>
            </div>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="h-5 w-5" />
            </Button>
          </div>
        </div>

        <div className="p-4 sm:p-6 space-y-6">
          {/* Location & Date */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
              <MapPin className="h-5 w-5 text-primary" />
              <div>
                <p className="text-xs text-muted-foreground">Lokasi</p>
                <p className="font-medium">{record.location}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
              <Calendar className="h-5 w-5 text-primary" />
              <div>
                <p className="text-xs text-muted-foreground">Waktu Pengukuran</p>
                <p className="font-medium">
                  {new Date(record.created_at).toLocaleDateString("id-ID", {
                    weekday: "long",
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
              </div>
            </div>
          </div>

          {/* Parameters */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Hasil Pengukuran Parameter</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {(Object.keys(STANDARD_VALUES) as ParameterKey[]).map((key) => {
                  const standard = STANDARD_VALUES[key]
                  const value = Number(record[key])
                  const paramStatus = checkParameterStatus(key, value)
                  const Icon = parameterIcons[key]
                  
                  const statusStyles = {
                    good: "border-green-200 bg-green-50",
                    warning: "border-yellow-200 bg-yellow-50",
                    danger: "border-red-200 bg-red-50",
                  }
                  
                  const textStyles = {
                    good: "text-green-700",
                    warning: "text-yellow-700",
                    danger: "text-red-700",
                  }

                  return (
                    <div 
                      key={key} 
                      className={`flex items-center gap-3 p-3 rounded-lg border ${statusStyles[paramStatus.status]}`}
                    >
                      <Icon className={`h-5 w-5 ${textStyles[paramStatus.status]}`} />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{standard.name}</p>
                        <p className="text-xs text-muted-foreground">
                          Standar: {standard.min} - {standard.max} {standard.unit}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className={`font-bold ${textStyles[paramStatus.status]}`}>
                          {value}
                        </p>
                        <p className="text-xs text-muted-foreground">{standard.unit}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* Notes */}
          {record.notes && (
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base">Catatan</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{record.notes}</p>
              </CardContent>
            </Card>
          )}

          {/* Recommendations */}
          <Card className="border-primary/20">
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <Lightbulb className="h-5 w-5 text-primary" />
                Rekomendasi Tindak Lanjut
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {recommendations.map((rec, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary text-xs font-medium">
                      {index + 1}
                    </span>
                    <span className="text-muted-foreground">{rec}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <Button onClick={onExportPDF} className="flex-1 gap-2">
              <Download className="h-4 w-4" />
              Download PDF
            </Button>
            <Button variant="outline" onClick={onClose} className="flex-1">
              Tutup
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
