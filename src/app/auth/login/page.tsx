// src/app/auth/login/page.tsx

"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { supabase } from "@/lib/supabase/client"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")
  const router = useRouter()

  const sendOtp = async () => {
    if (!email.includes("@")) {
      setMessage("Enter valid email")
      return
    }

    const { error } = await supabase.auth.signInWithOtp({
      email: email,
      options: {
        emailRedirectTo: "http://localhost:3000/dashboard",
      },
    })

    if (error) {
      setMessage(error.message)
      return
    }

    setMessage("Check your email for login link")
  }

  return (
    <div>
      <h1>Login</h1>

      <input
        placeholder="Enter email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <button onClick={sendOtp}>Send Login Link</button>

      {message && <p>{message}</p>}
    </div>
  )
}