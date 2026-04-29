// src/components/auth/LoginForm.tsx

"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { supabase } from "@/lib/supabase/client"

export default function LoginForm() {
  const [phone, setPhone] = useState("")
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState("")
  const router = useRouter()

  const handleLogin = async () => {
    if (phone.length !== 10) {
      setMessage("Please enter a valid 10-digit phone number")
      return
    }

    try {
      setLoading(true)
      setMessage("")

      const { error } = await supabase.auth.signInWithOtp({
        phone: `+91${phone}`
      })

      if (error) {
        setMessage(error.message)
        return
      }

      setMessage("OTP sent successfully")
      router.push("/dashboard")
    } catch (error) {
      setMessage("Something went wrong")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="w-full max-w-md rounded-xl border p-6 shadow-md">
        <h1 className="mb-4 text-2xl font-bold">Login</h1>

        <input
          type="text"
          placeholder="Enter phone number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="mb-4 w-full rounded border p-2"
        />

        <button
          onClick={handleLogin}
          disabled={loading}
          className="w-full rounded bg-black p-2 text-white"
        >
          {loading ? "Sending OTP..." : "Send OTP"}
        </button>

        {message && (
          <p className="mt-4 text-sm">{message}</p>
        )}
      </div>
    </div>
  )
}