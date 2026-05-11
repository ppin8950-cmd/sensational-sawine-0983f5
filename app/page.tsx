"use client"

import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { 
  Wind, 
  Thermometer, 
  Droplets, 
  Sun, 
  Volume2, 
  CloudFog,
  ArrowRight,
  Shield,
  BarChart3,
  FileText,
  TreesIcon,
  Building2
} from "lucide-react"

const features = [
  {
    icon: Thermometer,
    title: "Suhu Udara",
    description: "Pantau suhu ruangan secara akurat untuk kenyamanan lingkungan kerja"
  },
  {
    icon: Droplets,
    title: "Kelembapan",
    description: "Monitor tingkat kelembapan untuk mencegah pertumbuhan jamur dan bakteri"
  },
  {
    icon: Wind,
    title: "Aliran Udara",
    description: "Ukur kecepatan sirkulasi udara untuk ventilasi yang optimal"
  },
  {
    icon: Sun,
    title: "Pencahayaan",
    description: "Evaluasi tingkat pencahayaan untuk kesehatan mata dan produktivitas"
  },
  {
    icon: Volume2,
    title: "Kebisingan",
    description: "Deteksi tingkat kebisingan untuk lingkungan kerja yang kondusif"
  },
  {
    icon: CloudFog,
    title: "Partikulat (PM)",
    description: "Pantau PM₁₀ dan PM₂.₅ untuk kualitas udara yang sehat"
  }
]

const benefits = [
  {
    icon: Shield,
    title: "Standar Kesehatan",
    description: "Sesuai dengan standar Permenkes dan SNI untuk kualitas udara"
  },
  {
    icon: BarChart3,
    title: "Analisis Visual",
    description: "Grafik tren dan visualisasi data yang mudah dipahami"
  },
  {
    icon: FileText,
    title: "Laporan PDF",
    description: "Export data menjadi laporan PDF profesional"
  }
]

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Decorative Background */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-64 bg-gradient-to-b from-primary/10 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-64 bg-gradient-to-t from-secondary/10 to-transparent" />
        
        {/* Decorative Elements - Trees and Buildings */}
        <svg className="absolute bottom-0 left-0 w-full h-48 opacity-10" viewBox="0 0 1440 200" preserveAspectRatio="xMidYMax slice">
          {/* Trees */}
          <path d="M50,200 L70,150 L90,200 Z" fill="currentColor" className="text-primary" />
          <path d="M60,150 L70,120 L80,150 Z" fill="currentColor" className="text-primary" />
          <rect x="67" y="150" width="6" height="50" fill="currentColor" className="text-primary/70" />
          
          <path d="M150,200 L180,130 L210,200 Z" fill="currentColor" className="text-primary" />
          <path d="M165,130 L180,90 L195,130 Z" fill="currentColor" className="text-primary" />
          <rect x="176" y="130" width="8" height="70" fill="currentColor" className="text-primary/70" />
          
          {/* Buildings */}
          <rect x="300" y="100" width="60" height="100" fill="currentColor" className="text-secondary" />
          <rect x="305" y="110" width="12" height="15" fill="currentColor" className="text-background" />
          <rect x="323" y="110" width="12" height="15" fill="currentColor" className="text-background" />
          <rect x="343" y="110" width="12" height="15" fill="currentColor" className="text-background" />
          <rect x="305" y="135" width="12" height="15" fill="currentColor" className="text-background" />
          <rect x="323" y="135" width="12" height="15" fill="currentColor" className="text-background" />
          <rect x="343" y="135" width="12" height="15" fill="currentColor" className="text-background" />
          
          <rect x="380" y="80" width="50" height="120" fill="currentColor" className="text-secondary/80" />
          <rect x="450" y="120" width="40" height="80" fill="currentColor" className="text-secondary/60" />
          
          {/* More Trees */}
          <path d="M550,200 L580,140 L610,200 Z" fill="currentColor" className="text-primary" />
          <path d="M560,140 L580,100 L600,140 Z" fill="currentColor" className="text-primary" />
          <rect x="576" y="140" width="8" height="60" fill="currentColor" className="text-primary/70" />
          
          {/* More Buildings */}
          <rect x="700" y="90" width="70" height="110" fill="currentColor" className="text-secondary" />
          <rect x="790" y="110" width="50" height="90" fill="currentColor" className="text-secondary/70" />
          <rect x="860" y="130" width="45" height="70" fill="currentColor" className="text-secondary/50" />
          
          {/* Trees on right */}
          <path d="M1000,200 L1030,130 L1060,200 Z" fill="currentColor" className="text-primary" />
          <path d="M1010,130 L1030,90 L1050,130 Z" fill="currentColor" className="text-primary" />
          <rect x="1026" y="130" width="8" height="70" fill="currentColor" className="text-primary/70" />
          
          <path d="M1150,200 L1170,160 L1190,200 Z" fill="currentColor" className="text-primary" />
          <path d="M1155,160 L1170,130 L1185,160 Z" fill="currentColor" className="text-primary" />
          <rect x="1166" y="160" width="8" height="40" fill="currentColor" className="text-primary/70" />
          
          {/* Far right buildings */}
          <rect x="1280" y="100" width="55" height="100" fill="currentColor" className="text-secondary/60" />
          <rect x="1350" y="120" width="45" height="80" fill="currentColor" className="text-secondary/40" />
        </svg>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Wind className="h-6 w-6" />
            </div>
            <div>
              <span className="font-bold text-lg">AirQuality</span>
              <span className="text-primary font-semibold"> Monitor</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/auth/login">
              <Button variant="ghost">Masuk</Button>
            </Link>
            <Link href="/auth/sign-up">
              <Button>Daftar</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 md:py-32">
        <div className="container px-4">
          <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm text-primary mb-6">
              <Shield className="h-4 w-4" />
              <span>Sistem Monitoring Kualitas Udara Profesional</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-balance mb-6">
              Pantau Kualitas Udara
              <span className="text-primary"> Lingkungan Kerja </span>
              dengan Mudah
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-8 text-pretty">
              Sistem monitoring komprehensif untuk petugas sanitasi. Catat, analisis, dan laporkan kondisi kualitas udara sesuai standar kesehatan Indonesia.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/auth/sign-up">
                <Button size="lg" className="gap-2">
                  Mulai Sekarang
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/auth/login">
                <Button size="lg" variant="outline">
                  Sudah Punya Akun
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/50">
        <div className="container px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Parameter yang Dipantau</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Sistem kami memantau semua parameter penting kualitas udara sesuai standar Permenkes dan SNI
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="border-0 shadow-md hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <feature.icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-1">{feature.title}</h3>
                      <p className="text-muted-foreground text-sm">{feature.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20">
        <div className="container px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Kenapa Memilih <span className="text-primary">AirQuality Monitor</span>?
              </h2>
              <div className="space-y-6">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-secondary text-secondary-foreground">
                      <benefit.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">{benefit.title}</h3>
                      <p className="text-muted-foreground text-sm">{benefit.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <Card className="border-0 shadow-xl overflow-hidden">
                <div className="relative h-48 w-full">
                  <Image
                    src="/images/hero-environment.jpg"
                    alt="Lingkungan kota yang bersih dan hijau"
                    fill
                    className="object-cover"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <div className="flex items-center gap-3 mb-2">
                      <TreesIcon className="h-6 w-6" />
                      <Building2 className="h-6 w-6" />
                    </div>
                    <h3 className="text-xl font-bold">Lingkungan Sehat</h3>
                  </div>
                </div>
                <CardContent className="p-6">
                  <p className="text-muted-foreground text-sm mb-4">
                    Monitoring berkala membantu menjaga kualitas udara tetap dalam batas aman untuk kesehatan pekerja.
                  </p>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-4 rounded-lg bg-muted">
                      <div className="text-2xl font-bold text-primary">7</div>
                      <div className="text-sm text-muted-foreground">Parameter</div>
                    </div>
                    <div className="text-center p-4 rounded-lg bg-muted">
                      <div className="text-2xl font-bold text-secondary">PDF</div>
                      <div className="text-sm text-muted-foreground">Export</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-secondary text-white">
        <div className="container px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Siap Memantau Kualitas Udara?
          </h2>
          <p className="text-white/80 max-w-2xl mx-auto mb-8">
            Daftar sekarang dan mulai monitoring kualitas udara lingkungan kerja Anda dengan sistem yang mudah digunakan.
          </p>
          <Link href="/auth/sign-up">
            <Button size="lg" variant="secondary" className="gap-2">
              Daftar Gratis
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t">
        <div className="container px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Wind className="h-4 w-4" />
              </div>
              <span className="font-semibold">AirQuality Monitor</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Sistem Monitoring Kualitas Udara untuk Petugas Sanitasi
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
