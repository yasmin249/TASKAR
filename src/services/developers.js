import { supabase } from './supabaseClient'

export async function fetchDevelopers() {
  const { data, error } = await supabase
    .from('developers')
    .select('id, name, email')
    .order('name')

  if (error) throw error
  return data
}

export async function addDeveloper(name, email) {
  const { data, error } = await supabase
    .from('developers')
    .insert({ name, email: email || null })
    .select()

  if (error) throw error
  return data[0]
}
