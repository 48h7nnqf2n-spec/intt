import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import SetupPageClient from "@/components/setup-page-client"

export default async function SetupPage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/auth/login")
  }

  return <SetupPageClient />
}
