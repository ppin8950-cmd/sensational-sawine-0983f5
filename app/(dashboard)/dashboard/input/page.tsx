"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { 
  Loader2, 
  MapPin, 
  Thermometer, 
  Droplets, 
  Wind, 
  Sun, 
  Volume2, 
  CloudFog,
  AlertCircle,
  CheckCircle2,
  Save
} from "lucide-react"
import { STANDARD_VALUES, AirQualityFormData, checkParameterStatus } from "@/lib/types"

const parameterFields = [
  { 
    key: "temperature" as const, 
    icon: Thermometer, 
    color: "text-red-500",
    step: "0.1"
  },
  { 
    key: "humidity" as const, 
    icon: Droplets, 
    color: "text-blue-500",
    step: "0.1"
  },
  { 
    key: "airflow" as const, 
    icon: Wind, 
    color: "text-cyan-500",
    step: "0.01"
  },
  { 
    key: "lighting" as const, 
    icon: Sun, 
    color: "text-yellow-500",
    step: "1"
  },
  { 
    key: "noise" as const, 
    icon: Volume2, 
    color: "text-purple-500",
    step: "0.1"
  },
  { 
    key: "pm10" as const, 
    icon: CloudFog, 
    color: "text-gray-500",
    step: "0.1"
  },
  { 
    key: "pm25" as const, 
    icon: CloudFog, 
    color: "text-gray-600",
    step: "0.1"
  },
]

export default function InputDataPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)
  
  const [formData, setFormData] = useState<AirQualityFormData>({
    location: "",
    temperature: 0,
    humidity: 0,
    airflow: 0,
    lighting: 0,
    noise: 0,
    pm10: 0,
    pm25: 0,
    notes: "",
  })

  const handleInputChange = (field: keyof AirQualityFormData, value: string) => {
    if (field === "location" || field === "notes") {
      setFormData(prev => ({ ...prev, [field]: value }))
    } else {
      setFormData(prev => ({ ...prev, [field]: parseFloat(value) || 0 }))
    }
  }

  const getStatusColor = (key: keyof typeof STANDARD_VALUES, value: number) => {
    if (value === 0) return "border-input"
    const status = checkParameterStatus(key, value)
    switch (status.status) {
      case "good": return "border-green-500 bg-green-50"
      case "warning": return "border-yellow-500 bg-yellow-50"
      case "danger": return "border-red-500 bg-red-50"
      default: return "border-input"
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setIsLoading(true)

    try {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()

      if (!user) {
        setError("Sesi telah berakhir. Silakan login kembali.")
        return
      }

      const { error: insertError } = await supabase
        .from("air_quality_records")
        .insert({
          user_id: user.id,
          location: formData.location,
          temperature: formData.temperature,
          humidity: formData.humidity,
          airflow: formData.airflow,
          lighting: formData.lighting,
          noise: formData.noise,
          pm10: formData.pm10,
          pm25: formData.pm25,
          notes: formData.notes || null,
        })

      if (insertError) {
        setError("Gagal menyimpan data. Silakan coba lagi.")
        console.error(insertError)
        return
      }

      setSuccess(true)
      setTimeout(() => {
        router.push("/dashboard/history")
        router.refresh()
      }, 1500)
    } catch {
      setError("Terjadi kesalahan. Silakan coba lagi.")
    } finally {
      setIsLoading(false)
    }
  }

  if (success) {
    return (
      <div className="max-w-2xl mx-auto">
        <Card className="border-green-200 bg-green-50">
          <CardContent className="pt-6">
            <div className="text-center py-8">
              <div className="flex justify-center mb-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-600">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
              </div>
              <h2 className="text-xl font-bold text-green-800 mb-2">Data Berhasil Disimpan!</h2>
              <p className="text-green-700">
                Mengalihkan ke halaman riwayat...
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold">Input Data Kualitas Udara</h1>
        <p className="text-muted-foreground mt-1">
          Masukkan hasil pengukuran parameter kualitas udara
        </p>
      </div>

      {error && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Location */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <MapPin className="h-5 w-5 text-primary" />
              Lokasi Pengukuran
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <Label htmlFor="location">Nama Lokasi / Ruangan</Label>
              <Input
                id="location"
                placeholder="Contoh: Ruang Produksi Lantai 1"
                value={formData.location}
                onChange={(e) => handleInputChange("location", e.target.value)}
                required
                disabled={isLoading}
              />
            </div>
          </CardContent>
        </Card>

        {/* Parameters */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Parameter Pengukuran</CardTitle>
            <CardDescription>
              Warna input akan berubah sesuai status (hijau = baik, kuning = perhatian, merah = bahaya)
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {parameterFields.map(({ key, icon: Icon, color, step }) => {
                const standard = STANDARD_VALUES[key]
                const value = formData[key] as number
                
                return (
                  <div key={key} className="space-y-2">
                    <Label htmlFor={key} className="flex items-center gap-2">
                      <Icon className={`h-4 w-4 ${color}`} />
                      {standard.name}
                    </Label>
                    <div className="flex gap-2">
                      <Input
                        id={key}
                        type="number"
                        step={step}
                        min="0"
                        placeholder={`${standard.min} - ${standard.max}`}
                        value={value || ""}
                        onChange={(e) => handleInputChange(key, e.target.value)}
                        required
                        disabled={isLoading}
                        className={`${getStatusColor(key, value)} transition-colors`}
                      />
                      <span className="flex items-center text-sm text-muted-foreground min-w-[60px]">
                        {standard.unit}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Standar: {standard.min} - {standard.max} {standard.unit}
                    </p>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        {/* Notes */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Catatan Tambahan</CardTitle>
            <CardDescription>
              Tambahkan catatan atau keterangan jika diperlukan (opsional)
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Textarea
              placeholder="Contoh: Pengukuran dilakukan saat jam kerja pagi..."
              value={formData.notes}
              onChange={(e) => handleInputChange("notes", e.target.value)}
              disabled={isLoading}
              rows={4}
            />
          </CardContent>
        </Card>

        {/* Submit */}
        <div className="flex justify-end gap-4">
          <Button
            type="button"
            variant="outline"
            onClick={() => router.back()}
            disabled={isLoading}
          >
            Batal
          </Button>
          <Button type="submit" disabled={isLoading} className="gap-2">
            {isLoading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Menyimpan...
              </>
            ) : (
              <>
                <Save className="h-4 w-4" />
                Simpan Data
              </>
            )}
          </Button>
        </div>
      </form>
    </div>
  )
}
