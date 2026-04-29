// src/app/auth/verify/page.tsx

"use client"

import { useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { supabase } from "@/lib/supabase/client"

export default function VerifyPage() {
  const [otp, setOtp] = useState("")
  const [message, setMessage] = useState("")
  const router = useRouter()
  const searchParams = useSearchParams()

  const phone = searchParams.get("phone")

  const verifyOtp = async () => {
    const { error } = await supabase.auth.verifyOtp({
      phone: `+91${phone}`,
      token: otp,
      type: "sms",
    })

    if (error) {
      setMessage(error.message)
      return
    }

    router.push("/dashboard")
  }

  return (
    <div>
      <h1>Verify OTP</h1>
      <input
        placeholder="Enter OTP"
        onChange={(e) => setOtp(e.target.value)}
      />
      <button onClick={verifyOtp}>Verify</button>
      {message && <p>{message}</p>}
    </div>
  )
}