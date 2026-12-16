import { createClient } from '@supabase/supabase-js'
import { Database } from './database.types'

const miscUrl = process.env.NEXT_PUBLIC_MISC_USE_URL
const miscKey = process.env.NEXT_PUBLIC_MISC_USE_ANON_KEY
const supabase = miscUrl && miscKey ? createClient<Database>(miscUrl, miscKey) : null

export type SupabaseClient = NonNullable<typeof supabase>

export default supabase
