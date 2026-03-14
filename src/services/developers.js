import { supabase } from './supabaseClient'

export async function fetchDevelopers() {
  const { data, error } = await supabase
    .from('developers')
    .select('id, name')
    .order('name')

  if (error) throw error
  return data
}
