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

export async function fetchFilteredLogs({ developerId, dateFrom, dateTo } = {}) {
  let query = supabase
    .from('daily_logs')
    .select('*, developers(name)')
    .order('date', { ascending: false })
    .order('created_at', { ascending: false })

  if (developerId) query = query.eq('developer_id', developerId)
  if (dateFrom) query = query.gte('date', dateFrom)
  if (dateTo) query = query.lte('date', dateTo)

  const { data, error } = await query
  if (error) throw error
  return data
}
