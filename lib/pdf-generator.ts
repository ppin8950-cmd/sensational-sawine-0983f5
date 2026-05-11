import { jsPDF } from "jspdf"
import { AirQualityRecord, getOverallStatus, getRecommendations, checkParameterStatus, STANDARD_VALUES, ParameterKey } from "./types"

export async function generatePDF(records: AirQualityRecord[]) {
  const doc = new jsPDF()
  const pageWidth = doc.internal.pageSize.getWidth()
  const pageHeight = doc.internal.pageSize.getHeight()
  const margin = 20
  const contentWidth = pageWidth - margin * 2
  
  // Colors
  const primaryColor: [number, number, number] = [13, 148, 136] // teal-600
  const textColor: [number, number, number] = [31, 41, 55] // gray-800
  const mutedColor: [number, number, number] = [107, 114, 128] // gray-500
  const greenColor: [number, number, number] = [22, 163, 74] // green-600
  const yellowColor: [number, number, number] = [202, 138, 4] // yellow-600
  const redColor: [number, number, number] = [220, 38, 38] // red-600

  const getStatusColor = (status: "good" | "warning" | "danger"): [number, number, number] => {
    switch (status) {
      case "good": return greenColor
      case "warning": return yellowColor
      case "danger": return redColor
    }
  }

  const getStatusLabel = (status: "good" | "warning" | "danger"): string => {
    switch (status) {
      case "good": return "MEMENUHI SYARAT"
      case "warning": return "PERLU PERHATIAN"
      case "danger": return "TIDAK MEMENUHI SYARAT"
    }
  }

  records.forEach((record, index) => {
    if (index > 0) {
      doc.addPage()
    }

    let yPos = margin

    // Header
    doc.setFillColor(...primaryColor)
    doc.rect(0, 0, pageWidth, 40, "F")
    
    doc.setTextColor(255, 255, 255)
    doc.setFontSize(20)
    doc.setFont("helvetica", "bold")
    doc.text("LAPORAN KUALITAS UDARA", pageWidth / 2, 18, { align: "center" })
    
    doc.setFontSize(10)
    doc.setFont("helvetica", "normal")
    doc.text("Sistem Monitoring Kualitas Udara - AirQuality Monitor", pageWidth / 2, 28, { align: "center" })
    
    yPos = 55

    // Status Badge
    const status = getOverallStatus(record)
    const statusColor = getStatusColor(status)
    const statusLabel = getStatusLabel(status)
    
    doc.setFillColor(...statusColor)
    const statusWidth = doc.getTextWidth(statusLabel) + 20
    doc.roundedRect(pageWidth / 2 - statusWidth / 2, yPos - 7, statusWidth, 14, 3, 3, "F")
    doc.setTextColor(255, 255, 255)
    doc.setFontSize(10)
    doc.setFont("helvetica", "bold")
    doc.text(statusLabel, pageWidth / 2, yPos, { align: "center" })
    
    yPos += 20

    // Location & Date
    doc.setTextColor(...textColor)
    doc.setFontSize(11)
    doc.setFont("helvetica", "bold")
    doc.text("Lokasi:", margin, yPos)
    doc.setFont("helvetica", "normal")
    doc.text(record.location, margin + 30, yPos)
    
    yPos += 8
    doc.setFont("helvetica", "bold")
    doc.text("Tanggal:", margin, yPos)
    doc.setFont("helvetica", "normal")
    const dateStr = new Date(record.created_at).toLocaleDateString("id-ID", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
    doc.text(dateStr, margin + 30, yPos)
    
    yPos += 15

    // Divider
    doc.setDrawColor(...primaryColor)
    doc.setLineWidth(0.5)
    doc.line(margin, yPos, pageWidth - margin, yPos)
    
    yPos += 15

    // Parameters Table Header
    doc.setFillColor(240, 240, 240)
    doc.rect(margin, yPos - 5, contentWidth, 12, "F")
    
    doc.setTextColor(...textColor)
    doc.setFontSize(9)
    doc.setFont("helvetica", "bold")
    
    const colWidths = [55, 25, 45, 45]
    let xPos = margin + 5
    doc.text("Parameter", xPos, yPos + 2)
    xPos += colWidths[0]
    doc.text("Nilai", xPos, yPos + 2)
    xPos += colWidths[1]
    doc.text("Standar", xPos, yPos + 2)
    xPos += colWidths[2]
    doc.text("Status", xPos, yPos + 2)
    
    yPos += 15

    // Parameters Data
    const parameters: ParameterKey[] = ["temperature", "humidity", "airflow", "lighting", "noise", "pm10", "pm25"]
    
    parameters.forEach((key) => {
      const standard = STANDARD_VALUES[key]
      const value = Number(record[key])
      const paramStatus = checkParameterStatus(key, value)
      const paramStatusColor = getStatusColor(paramStatus.status)
      
      doc.setFont("helvetica", "normal")
      doc.setFontSize(9)
      
      xPos = margin + 5
      doc.setTextColor(...textColor)
      doc.text(standard.name, xPos, yPos)
      
      xPos += colWidths[0]
      doc.setTextColor(...paramStatusColor)
      doc.setFont("helvetica", "bold")
      doc.text(`${value} ${standard.unit}`, xPos, yPos)
      
      xPos += colWidths[1]
      doc.setTextColor(...mutedColor)
      doc.setFont("helvetica", "normal")
      doc.text(`${standard.min} - ${standard.max} ${standard.unit}`, xPos, yPos)
      
      xPos += colWidths[2]
      doc.setTextColor(...paramStatusColor)
      doc.setFont("helvetica", "bold")
      doc.text(paramStatus.message, xPos, yPos)
      
      yPos += 10
    })

    yPos += 10

    // Divider
    doc.setDrawColor(...primaryColor)
    doc.line(margin, yPos, pageWidth - margin, yPos)
    
    yPos += 15

    // Recommendations
    doc.setTextColor(...primaryColor)
    doc.setFontSize(12)
    doc.setFont("helvetica", "bold")
    doc.text("Rekomendasi Tindak Lanjut", margin, yPos)
    
    yPos += 10
    
    const recommendations = getRecommendations(record)
    doc.setTextColor(...textColor)
    doc.setFontSize(9)
    doc.setFont("helvetica", "normal")
    
    recommendations.forEach((rec, i) => {
      const lines = doc.splitTextToSize(`${i + 1}. ${rec}`, contentWidth - 10)
      lines.forEach((line: string) => {
        if (yPos > pageHeight - 30) {
          doc.addPage()
          yPos = margin
        }
        doc.text(line, margin + 5, yPos)
        yPos += 6
      })
      yPos += 2
    })

    // Notes if exists
    if (record.notes) {
      yPos += 10
      doc.setTextColor(...primaryColor)
      doc.setFontSize(12)
      doc.setFont("helvetica", "bold")
      doc.text("Catatan", margin, yPos)
      
      yPos += 10
      doc.setTextColor(...mutedColor)
      doc.setFontSize(9)
      doc.setFont("helvetica", "normal")
      const noteLines = doc.splitTextToSize(record.notes, contentWidth - 10)
      noteLines.forEach((line: string) => {
        if (yPos > pageHeight - 30) {
          doc.addPage()
          yPos = margin
        }
        doc.text(line, margin + 5, yPos)
        yPos += 6
      })
    }

    // Footer
    doc.setFillColor(...primaryColor)
    doc.rect(0, pageHeight - 20, pageWidth, 20, "F")
    
    doc.setTextColor(255, 255, 255)
    doc.setFontSize(8)
    doc.setFont("helvetica", "normal")
    doc.text(
      `Dicetak pada: ${new Date().toLocaleDateString("id-ID", { 
        year: "numeric", 
        month: "long", 
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      })}`,
      pageWidth / 2,
      pageHeight - 10,
      { align: "center" }
    )
    
    // Page number
    doc.text(
      `Halaman ${index + 1} dari ${records.length}`,
      pageWidth - margin,
      pageHeight - 10,
      { align: "right" }
    )
  })

  // Save
  const fileName = records.length === 1 
    ? `laporan-kualitas-udara-${records[0].location.replace(/\s+/g, "-").toLowerCase()}-${new Date().toISOString().split("T")[0]}.pdf`
    : `laporan-kualitas-udara-semua-${new Date().toISOString().split("T")[0]}.pdf`
  
  doc.save(fileName)
}
