import { createClient } from "@/lib/supabase/server"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { 
  PlusCircle, 
  History, 
  Thermometer, 
  Droplets, 
  Wind, 
  Sun, 
  Volume2, 
  CloudFog,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  ArrowRight
} from "lucide-react"
import { AirQualityRecord, getOverallStatus, STANDARD_VALUES } from "@/lib/types"

export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  
  // Fetch recent records
  const { data: records } = await supabase
    .from("air_quality_records")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(5)

  const recentRecords = (records || []) as AirQualityRecord[]
  
  // Calculate statistics
  const totalRecords = recentRecords.length
  const goodCount = recentRecords.filter(r => getOverallStatus(r) === "good").length
  const warningCount = recentRecords.filter(r => getOverallStatus(r) === "warning").length
  const dangerCount = recentRecords.filter(r => getOverallStatus(r) === "danger").length

  const userName = user?.user_metadata?.full_name || user?.email?.split("@")[0] || "User"

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">
            Selamat Datang, <span className="text-primary">{userName}</span>
          </h1>
          <p className="text-muted-foreground mt-1">
            Pantau dan kelola data kualitas udara lingkungan Anda
          </p>
        </div>
        <Link href="/dashboard/input">
          <Button className="gap-2 w-full sm:w-auto">
            <PlusCircle className="h-4 w-4" />
            Input Data Baru
          </Button>
        </Link>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <History className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold">{totalRecords}</p>
                <p className="text-xs text-muted-foreground">Total Data</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-100">
                <CheckCircle2 className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-green-600">{goodCount}</p>
                <p className="text-xs text-muted-foreground">Memenuhi Syarat</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-yellow-100">
                <AlertTriangle className="h-5 w-5 text-yellow-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-yellow-600">{warningCount}</p>
                <p className="text-xs text-muted-foreground">Perlu Perhatian</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-red-100">
                <XCircle className="h-5 w-5 text-red-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-red-600">{dangerCount}</p>
                <p className="text-xs text-muted-foreground">Tidak Memenuhi</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Parameter Standards Info */}
      <Card>
        <CardHeader>
          <CardTitle>Standar Parameter Kualitas Udara</CardTitle>
          <CardDescription>
            Nilai baku mutu sesuai Permenkes dan SNI Indonesia
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {[
              { key: "temperature", icon: Thermometer, color: "text-red-500" },
              { key: "humidity", icon: Droplets, color: "text-blue-500" },
              { key: "airflow", icon: Wind, color: "text-cyan-500" },
              { key: "lighting", icon: Sun, color: "text-yellow-500" },
              { key: "noise", icon: Volume2, color: "text-purple-500" },
              { key: "pm10", icon: CloudFog, color: "text-gray-500" },
              { key: "pm25", icon: CloudFog, color: "text-gray-600" },
            ].map(({ key, icon: Icon, color }) => {
              const standard = STANDARD_VALUES[key as keyof typeof STANDARD_VALUES]
              return (
                <div key={key} className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
                  <Icon className={`h-5 w-5 ${color} shrink-0 mt-0.5`} />
                  <div>
                    <p className="font-medium text-sm">{standard.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {standard.min} - {standard.max} {standard.unit}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Recent Records */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Data Terbaru</CardTitle>
            <CardDescription>
              {totalRecords > 0 ? "5 data terakhir yang diinput" : "Belum ada data"}
            </CardDescription>
          </div>
          {totalRecords > 0 && (
            <Link href="/dashboard/history">
              <Button variant="outline" size="sm" className="gap-2">
                Lihat Semua
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          )}
        </CardHeader>
        <CardContent>
          {totalRecords === 0 ? (
            <div className="text-center py-12">
              <div className="flex justify-center mb-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted">
                  <PlusCircle className="h-8 w-8 text-muted-foreground" />
                </div>
              </div>
              <h3 className="font-semibold mb-2">Belum Ada Data</h3>
              <p className="text-muted-foreground text-sm mb-4">
                Mulai dengan menginput data kualitas udara pertama Anda
              </p>
              <Link href="/dashboard/input">
                <Button className="gap-2">
                  <PlusCircle className="h-4 w-4" />
                  Input Data Pertama
                </Button>
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {recentRecords.map((record) => {
                const status = getOverallStatus(record)
                const statusConfig = {
                  good: { label: "Memenuhi Syarat", color: "bg-green-100 text-green-700", icon: CheckCircle2 },
                  warning: { label: "Perlu Perhatian", color: "bg-yellow-100 text-yellow-700", icon: AlertTriangle },
                  danger: { label: "Tidak Memenuhi", color: "bg-red-100 text-red-700", icon: XCircle },
                }
                const config = statusConfig[status]
                const StatusIcon = config.icon

                return (
                  <div
                    key={record.id}
                    className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-lg border gap-3"
                  >
                    <div className="flex items-start gap-3">
                      <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${config.color}`}>
                        <StatusIcon className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="font-medium">{record.location}</p>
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
                    <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${config.color} w-fit`}>
                      {config.label}
                    </span>
                  </div>
                )
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
