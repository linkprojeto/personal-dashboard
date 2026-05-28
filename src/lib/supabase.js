import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://ahegvonahddnxevgxzmx.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFoZWd2b25haGRkbnhldmd4em14Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzk4NzkxMzksImV4cCI6MjA5NTQ1NTEzOX0.KJ9AiWoobCXQGWXh7hdKEMduiS1PVqhtfNjESdnfQ1w'

export const supabase = createClient(
  supabaseUrl,
  supabaseKey
)