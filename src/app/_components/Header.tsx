'use client'

import Image from "next/image"
import Link from "next/link"
import { useSupabaseSession } from "../_hooks/useSupabaseSession"

type Props = {
  variant: "floating" | "fixed"
}

export default function Header({ variant }: Props) {
  const { token, isLoading } = useSupabaseSession();

  return (
    <header className={variant === "floating"
      ? `fixed top-4 md:top-8 left-1/2 -translate-x-1/2 max-w-290 w-[calc(100%-24px)] md:w-full flex items-center justify-between bg-white py-3 pl-4 pr-3 md:pl-9 md:pr-4 rounded-[15px]`
      : `fixed top-0 z-50 w-full flex items-center justify-between bg-white py-3 pl-4 pr-3 md:pl-9 md:pr-4`}>
      <h1 className="shrink-0">
        <Link href="/"><Image src="/images/shared/logo.svg" width={106} height={34} alt="myカルテ" className="w-22 md:w-26.5 h-auto" /></Link>
      </h1>
      <div className="nav-wrap flex items-center gap-7">
        <nav className="nav-menu hidden lg:block">
          <ul className="flex items-center gap-2">
            <li className="text-sm font-bold py-2 px-4 rounded-[5px] hover:bg-(--color-bg) duration-300"><Link href="/#about"><span className="font-en">my</span>カルテとは</Link></li>
            <li className="text-sm font-bold py-2 px-4 rounded-[5px] hover:bg-(--color-bg) duration-300"><Link href="/#use">使い方</Link></li>
            <li className="text-sm font-bold py-2 px-4 rounded-[5px] hover:bg-(--color-bg) duration-300"><Link href="/#function">便利な機能</Link></li>
            <li className="text-sm font-bold py-2 px-4 rounded-[5px] hover:bg-(--color-bg) duration-300"><Link href="/#scene">活用シーン</Link></li>
            <li className="text-sm font-bold py-2 px-4 rounded-[5px] hover:bg-(--color-bg) duration-300"><Link href="/#faq">よくあるご質問</Link></li>
          </ul>
        </nav>
        {isLoading ? null :
          token
            ? (
              <ul className="flex items-center gap-2 md:gap-4">
                <li>
                  <Link href="/mykarte" className="bg-(--color-primary) rounded-[5px] py-2 px-3 md:px-5 whitespace-nowrap text-white font-bold text-sm tracking-wider border-2 border-transparent hover:bg-transparent hover:text-(--color-primary) hover:border-(--color-primary) duration-300">ホームへ戻る</Link>
                </li>
              </ul>
            )
            : (
              <ul className="auth-actions flex items-center gap-2 md:gap-4">
                <li>
                  <Link href="/signup" className="bg-(--color-primary) rounded-[5px] py-2 px-3 md:px-5 whitespace-nowrap text-white font-bold text-sm tracking-wider border-2 border-transparent hover:bg-transparent hover:text-(--color-primary) hover:border-(--color-primary) duration-300">無料登録</Link>
                </li>
                <li>
                  <Link href="/login" className="rounded-[5px] py-2 px-3 md:px-5 whitespace-nowrap font-bold text-sm hover:bg-(--color-bg) duration-300">ログイン</Link>
                </li>
              </ul>
            )
        }
      </div>
    </header>
  )
}