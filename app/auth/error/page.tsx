import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { AlertTriangle, ArrowLeft, RefreshCw } from "lucide-react"

export default function AuthErrorPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-destructive/5 to-transparent" />
      </div>

      <header className="w-full border-b bg-background/95 backdrop-blur">
        <div className="container flex h-16 items-center px-4">
          <Link href="/" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="h-4 w-4" />
            <span>Kembali ke Beranda</span>
          </Link>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center p-4">
        <Card className="w-full max-w-md shadow-xl border-0">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-destructive/10 text-destructive">
                <AlertTriangle className="h-8 w-8" />
              </div>
            </div>
            <CardTitle className="text-2xl font-bold">Terjadi Kesalahan</CardTitle>
            <CardDescription>
              Maaf, terjadi kesalahan saat proses autentikasi
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="bg-muted p-4 rounded-lg text-sm text-muted-foreground">
              <p>Kemungkinan penyebab:</p>
              <ul className="list-disc list-inside mt-2 space-y-1">
                <li>Link konfirmasi sudah kadaluarsa</li>
                <li>Link sudah pernah digunakan</li>
                <li>Terjadi gangguan koneksi</li>
              </ul>
            </div>
          </CardContent>
          <CardFooter className="flex flex-col gap-3">
            <Link href="/auth/sign-up" className="w-full">
              <Button className="w-full gap-2">
                <RefreshCw className="h-4 w-4" />
                Coba Daftar Ulang
              </Button>
            </Link>
            <Link href="/auth/login" className="w-full">
              <Button variant="outline" className="w-full">
                Ke Halaman Login
              </Button>
            </Link>
          </CardFooter>
        </Card>
      </main>
    </div>
  )
}
