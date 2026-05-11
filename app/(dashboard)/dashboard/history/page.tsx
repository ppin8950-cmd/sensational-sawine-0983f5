import { createClient } from "@/lib/supabase/server"
import { AirQualityRecord } from "@/lib/types"
import { HistoryClient } from "@/components/history-client"

export default async function HistoryPage() {
  const supabase = await createClient()
  
  // Fetch all records
  const { data: records } = await supabase
    .from("air_quality_records")
    .select("*")
    .order("created_at", { ascending: false })

  const allRecords = (records || []) as AirQualityRecord[]

  return <HistoryClient initialRecords={allRecords} />
}
