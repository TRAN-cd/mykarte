'use client'

import Link from "next/link"
import { useEffect, useState } from "react"
import { useGuestLogin } from "@/app/_hooks/useGuestLogin"

const BUTTON_BASE =
  "block w-full rounded-[0.3125rem] py-2.5 px-4 whitespace-nowrap font-bold text-sm tracking-wider text-center border md:border-2 duration-300 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"

export default function FixedCta() {
  const [isVisible, setIsVisible] = useState(false)
  const { guestLogin, isGuestLoggingIn, guestLoginError } = useGuestLogin()

  useEffect(() => {
    const mv = document.getElementById("mv")
    if (!mv) return

    const observer = new IntersectionObserver(([entry]) => {
      setIsVisible(!entry.isIntersecting)
    })
    observer.observe(mv)

    return () => observer.disconnect()
  }, [])

  return (
    <div
      inert={!isVisible}
      className={`fixed z-40 duration-300
        inset-x-0 bottom-0 bg-white/95 px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] shadow-[0_-0.25rem_1.25rem_rgba(28,43,36,0.08)]
        md:inset-x-auto md:right-5 md:bottom-5 md:w-60 md:p-5 md:rounded-[1.25rem] md:bg-white md:drop-shadow-[0_0.2rem_1rem_rgba(91,182,127,0.18)]
        ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"}`}
    >
      <div className="flex md:flex-col gap-3">
        <Link
          href="/signup"
          className={`${BUTTON_BASE} bg-(--color-primary) text-white border-transparent hover:bg-transparent hover:text-(--color-primary) hover:border-(--color-primary)`}
        >
          無料登録
        </Link>
        <button
          type="button"
          onClick={guestLogin}
          disabled={isGuestLoggingIn}
          className={`${BUTTON_BASE} bg-(--color-bg) text-(--color-primary) border-(--color-primary) hover:bg-(--color-primary) hover:text-white`}
        >
          {isGuestLoggingIn ? "ログイン中…" : "ゲストとしてログイン"}
        </button>
      </div>
      {guestLoginError && (
        <p role="alert" className="text-xs text-(--color-danger) mt-2 text-center">{guestLoginError}</p>
      )}
    </div>
  )
}