"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { 
  Table, 
  History, 
  BarChart3, 
  Download, 
  CheckCircle2, 
  AlertTriangle, 
  XCircle,
  FileText,
  Loader2,
  Trash2
} from "lucide-react"
import { AirQualityRecord, getOverallStatus, getRecommendations, checkParameterStatus, STANDARD_VALUES, ParameterKey } from "@/lib/types"
import { AirQualityChart } from "@/components/air-quality-chart"
import { RecordDetailModal } from "@/components/record-detail-modal"
import { generatePDF } from "@/lib/pdf-generator"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"

interface HistoryClientProps {
  initialRecords: AirQualityRecord[]
}

export function HistoryClient({ initialRecords }: HistoryClientProps) {
  const router = useRouter()
  const [records, setRecords] = useState(initialRecords)
  const [selectedRecord, setSelectedRecord] = useState<AirQualityRecord | null>(null)
  const [isExporting, setIsExporting] = useState(false)
  const [selectedParameter, setSelectedParameter] = useState<ParameterKey>("temperature")
  const [isDeleting, setIsDeleting] = useState<string | null>(null)

  const handleExportPDF = async (record?: AirQualityRecord) => {
    setIsExporting(true)
    try {
      if (record) {
        await generatePDF([record])
      } else {
        await generatePDF(records)
      }
    } finally {
      setIsExporting(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm("Apakah Anda yakin ingin menghapus data ini?")) return
    
    setIsDeleting(id)
    try {
      const supabase = createClient()
      const { error } = await supabase
        .from("air_quality_records")
        .delete()
        .eq("id", id)

      if (!error) {
        setRecords(prev => prev.filter(r => r.id !== id))
        router.refresh()
      }
    } finally {
      setIsDeleting(null)
    }
  }

  const statusConfig = {
    good: { label: "Memenuhi Syarat", color: "bg-green-100 text-green-700", icon: CheckCircle2 },
    warning: { label: "Perlu Perhatian", color: "bg-yellow-100 text-yellow-700", icon: AlertTriangle },
    danger: { label: "Tidak Memenuhi", color: "bg-red-100 text-red-700", icon: XCircle },
  }

  // Prepare chart data - reverse to show oldest first
  const chartData = [...records].reverse().map(record => ({
    date: new Date(record.created_at).toLocaleDateString("id-ID", { day: "2-digit", month: "short" }),
    fullDate: new Date(record.created_at).toLocaleDateString("id-ID", { 
      day: "numeric", 
      month: "long", 
      year: "numeric" 
    }),
    location: record.location,
    temperature: Number(record.temperature),
    humidity: Number(record.humidity),
    airflow: Number(record.airflow),
    lighting: Number(record.lighting),
    noise: Number(record.noise),
    pm10: Number(record.pm10),
    pm25: Number(record.pm25),
  }))

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold flex items-center gap-2">
            <History className="h-7 w-7 text-primary" />
            Riwayat Data
          </h1>
          <p className="text-muted-foreground mt-1">
            {records.length} data tercatat
          </p>
        </div>
        {records.length > 0 && (
          <Button 
            onClick={() => handleExportPDF()} 
            className="gap-2" 
            disabled={isExporting}
          >
            {isExporting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Mengekspor...
              </>
            ) : (
              <>
                <Download className="h-4 w-4" />
                Export Semua (PDF)
              </>
            )}
          </Button>
        )}
      </div>

      {records.length === 0 ? (
        <Card>
          <CardContent className="pt-6">
            <div className="text-center py-12">
              <div className="flex justify-center mb-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted">
                  <FileText className="h-8 w-8 text-muted-foreground" />
                </div>
              </div>
              <h3 className="font-semibold mb-2">Belum Ada Data</h3>
              <p className="text-muted-foreground text-sm">
                Data yang Anda input akan muncul di sini
              </p>
            </div>
          </CardContent>
        </Card>
      ) : (
        <Tabs defaultValue="table" className="space-y-6">
          <TabsList className="grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="table" className="gap-2">
              <Table className="h-4 w-4" />
              Tabel Data
            </TabsTrigger>
            <TabsTrigger value="chart" className="gap-2">
              <BarChart3 className="h-4 w-4" />
              Grafik Tren
            </TabsTrigger>
          </TabsList>

          <TabsContent value="table" className="space-y-4">
            <div className="grid gap-4">
              {records.map((record) => {
                const status = getOverallStatus(record)
                const config = statusConfig[status]
                const StatusIcon = config.icon

                return (
                  <Card key={record.id} className="overflow-hidden">
                    <CardContent className="p-0">
                      <div className="flex flex-col lg:flex-row">
                        {/* Main Info */}
                        <div className="flex-1 p-4 lg:p-6">
                          <div className="flex items-start justify-between mb-4">
                            <div className="flex items-start gap-3">
                              <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${config.color}`}>
                                <StatusIcon className="h-5 w-5" />
                              </div>
                              <div>
                                <h3 className="font-semibold">{record.location}</h3>
                                <p className="text-sm text-muted-foreground">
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
                            <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${config.color}`}>
                              {config.label}
                            </span>
                          </div>

                          {/* Parameter Grid */}
                          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
                            {(["temperature", "humidity", "airflow", "lighting", "noise", "pm10", "pm25"] as ParameterKey[]).map((key) => {
                              const standard = STANDARD_VALUES[key]
                              const paramStatus = checkParameterStatus(key, Number(record[key]))
                              const statusColors = {
                                good: "text-green-600",
                                warning: "text-yellow-600",
                                danger: "text-red-600",
                              }

                              return (
                                <div key={key} className="text-center p-2 bg-muted/50 rounded-lg">
                                  <p className="text-xs text-muted-foreground truncate">{standard.name}</p>
                                  <p className={`font-semibold ${statusColors[paramStatus.status]}`}>
                                    {record[key]}
                                  </p>
                                  <p className="text-xs text-muted-foreground">{standard.unit}</p>
                                </div>
                              )
                            })}
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="flex lg:flex-col items-center gap-2 p-4 lg:p-6 lg:border-l border-t lg:border-t-0 bg-muted/30">
                          <Button
                            variant="outline"
                            size="sm"
                            className="gap-2 flex-1 lg:w-full"
                            onClick={() => setSelectedRecord(record)}
                          >
                            <FileText className="h-4 w-4" />
                            Detail
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            className="gap-2 flex-1 lg:w-full"
                            onClick={() => handleExportPDF(record)}
                            disabled={isExporting}
                          >
                            <Download className="h-4 w-4" />
                            PDF
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            className="gap-2 flex-1 lg:w-full text-destructive hover:text-destructive"
                            onClick={() => handleDelete(record.id)}
                            disabled={isDeleting === record.id}
                          >
                            {isDeleting === record.id ? (
                              <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                              <Trash2 className="h-4 w-4" />
                            )}
                            Hapus
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </TabsContent>

          <TabsContent value="chart" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <CardTitle>Grafik Tren Parameter</CardTitle>
                    <CardDescription>
                      Visualisasi perubahan nilai parameter dari waktu ke waktu
                    </CardDescription>
                  </div>
                  <Select
                    value={selectedParameter}
                    onValueChange={(value) => setSelectedParameter(value as ParameterKey)}
                  >
                    <SelectTrigger className="w-full sm:w-[200px]">
                      <SelectValue placeholder="Pilih parameter" />
                    </SelectTrigger>
                    <SelectContent>
                      {(Object.keys(STANDARD_VALUES) as ParameterKey[]).map((key) => (
                        <SelectItem key={key} value={key}>
                          {STANDARD_VALUES[key].name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </CardHeader>
              <CardContent>
                <AirQualityChart 
                  data={chartData} 
                  parameter={selectedParameter}
                />
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      )}

      {/* Detail Modal */}
      {selectedRecord && (
        <RecordDetailModal
          record={selectedRecord}
          recommendations={getRecommendations(selectedRecord)}
          onClose={() => setSelectedRecord(null)}
          onExportPDF={() => handleExportPDF(selectedRecord)}
        />
      )}
    </div>
  )
}
