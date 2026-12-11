'use client'

import { useRouter } from "next/navigation"
import { useState } from "react"
import { supabase } from "../_libs/supabase"



export const useGuestLogin = () => {
  const router = useRouter()
  const [isGuestLoggingIn, setIsGuestLoggingIn] = useState(false)
  const [guestLoginError, setGuestLoginError] = useState<string | null>(null)

  const guestLogin = async () => {
    setIsGuestLoggingIn(true)
    setGuestLoginError(null)

    try {
      const responce = await fetch("/api/guest-login", { method: "POST" })
      if (!responce.ok) throw new Error()
      
      const { accessToken, refreshToken } = await responce.json()
      const { error } = await supabase.auth.setSession({
        access_token: accessToken,
        refresh_token: refreshToken
      })
      if (error) throw error

      router.push("/mykarte")
    } catch {
      setGuestLoginError("ゲストログインに失敗しました。時間をおいて再度お試しください。")
    } finally {
      setIsGuestLoggingIn(false)
    }
  }

  return { guestLogin, isGuestLoggingIn, guestLoginError}
}