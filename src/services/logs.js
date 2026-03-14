import { supabase } from './supabaseClient'

function today() {
  return new Date().toISOString().split('T')[0]
}

export async function fetchTodayLogs() {
  const { data, error } = await supabase
    .from('daily_logs')
    .select('*, developers(name)')
    .eq('date', today())
    .order('created_at', { ascending: false })

  if (error) throw error
  return data
}

export async function upsertLog(log) {
  const { data, error } = await supabase
    .from('daily_logs')
    .upsert(
      { ...log, date: today() },
      { onConflict: 'developer_id,date' }
    )
    .select()

  if (error) throw error
  return data
}
