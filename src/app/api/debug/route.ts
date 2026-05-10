import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export async function GET() {
  const supabase = await createClient()
  const { data: { session }, error: sessionError } = await supabase.auth.getSession()
  const { data: { user }, error: userError } = await supabase.auth.getUser()

  return NextResponse.json({
    session: session ? { user_id: session.user.id, email: session.user.email } : null,
    user: user ? { id: user.id, email: user.email } : null,
    sessionError: sessionError?.message,
    userError: userError?.message,
  })
}
