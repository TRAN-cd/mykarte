'use client'

import Image from "next/image"
import Link from "next/link"
import { useEffect, useState } from "react"
import { useSupabaseSession } from "../_hooks/useSupabaseSession"

type Props = {
  variant: "floating" | "fixed"
}

const NAV_ITEMS = [
  { href: "/#about", label: <><span className="font-en">my</span>カルテとは</> },
  { href: "/#use", label: "使い方" },
  { href: "/#features", label: "便利な機能" },
  { href: "/#use-cases", label: "活用シーン" },
  { href: "/#faq", label: "よくあるご質問" },
]

export default function Header({ variant }: Props) {
  const { token, isLoading } = useSupabaseSession();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const isFloating = variant === "floating";

  const closeMenu = () => setIsMenuOpen(false);

  // メニューが開いている間：背景のスクロールを止める・Escキーで閉じる・PC幅になったら閉じる
  useEffect(() => {
    if (!isMenuOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsMenuOpen(false);
    };
    const mediaQuery = window.matchMedia("(min-width: 1024px)");
    const handleResize = (e: MediaQueryListEvent) => {
      if (e.matches) setIsMenuOpen(false);
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);
    mediaQuery.addEventListener("change", handleResize);

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleKeyDown);
      mediaQuery.removeEventListener("change", handleResize);
    };
  }, [isMenuOpen]);

  // ログイン状態に応じたボタン（PCのヘッダーとSPのメニューで共通）
  const authButtons = (isInMenu: boolean) => {
    if (isLoading) return null;

    const baseClass = "rounded-[0.3125rem] py-2 px-3 md:px-5 whitespace-nowrap font-bold text-sm duration-300 text-center";
    const primaryClass = `${baseClass} bg-(--color-primary) text-white tracking-wider border-2 border-transparent hover:bg-transparent hover:text-(--color-primary) hover:border-(--color-primary)`;
    const secondaryClass = `${baseClass} hover:bg-(--color-bg) ${isInMenu ? "border-2 border-(--color-primary) text-(--color-primary)" : ""}`;
    const listClass = isInMenu ? "flex flex-col gap-3" : "flex items-center gap-2 md:gap-4";

    return token ? (
      <ul className={listClass}>
        <li>
          <Link href="/mykarte" onClick={closeMenu} className={`block ${primaryClass}`}>ホームへ戻る</Link>
        </li>
      </ul>
    ) : (
      <ul className={listClass}>
        <li>
          <Link href="/signup" onClick={closeMenu} className={`block ${primaryClass}`}>無料登録</Link>
        </li>
        <li>
          <Link href="/login" onClick={closeMenu} className={`block ${secondaryClass}`}>ログイン</Link>
        </li>
      </ul>
    );
  };

  return (
    <header className={isFloating
      ? "fixed z-50 top-0 left-0 w-full flex items-center justify-between px-4 py-3 lg:top-8 lg:left-1/2 lg:-translate-x-1/2 lg:w-[calc(100%-2.5rem)] lg:max-w-290 lg:bg-white lg:pl-9 lg:pr-4 lg:rounded-[0.9375rem]"
      : "fixed top-0 z-50 w-full flex items-center justify-between bg-white py-3 pl-4 pr-3 md:pl-9 md:pr-4"}>
      <h1 className="shrink-0">
        <Link href="/" onClick={closeMenu}><Image src="/images/shared/logo.svg" width={106} height={34} alt="myカルテ" className="w-34 lg:w-26.5 h-auto" /></Link>
      </h1>

      <div className="hidden lg:flex items-center gap-7">
        <nav aria-label="メインメニュー">
          <ul className="flex items-center gap-2">
            {NAV_ITEMS.map((item) => (
              <li key={item.href} className="text-sm font-bold py-2 px-4 rounded-[0.3125rem] hover:bg-(--color-bg) duration-300">
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        {authButtons(false)}
      </div>

      {/* SP：MENUボタン（白い丸） */}
      <button
        type="button"
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        aria-expanded={isMenuOpen}
        aria-controls="sp-menu"
        aria-label={isMenuOpen ? "メニューを閉じる" : "メニューを開く"}
        className="lg:hidden w-16 h-16 shrink-0 flex flex-col justify-center items-center gap-1.5 bg-white rounded-full cursor-pointer"
      >
        <span className="relative block w-7 h-2.5">
          <span className={`absolute left-0 w-full h-0.5 bg-(--color-primary) rounded-full duration-300 ${isMenuOpen ? "top-1/2 -translate-y-1/2 rotate-45" : "top-0"}`} />
          <span className={`absolute left-0 w-full h-0.5 bg-(--color-primary) rounded-full duration-300 ${isMenuOpen ? "top-1/2 -translate-y-1/2 -rotate-45" : "bottom-0"}`} />
        </span>
        <span className="font-en text-[0.625rem] font-bold text-(--color-primary) tracking-wider leading-none">
          {isMenuOpen ? "CLOSE" : "MENU"}
        </span>
      </button>

      {/* SP：開いたメニュー */}
      <div
        id="sp-menu"
        inert={!isMenuOpen}
        className={`lg:hidden absolute left-3 right-3 top-full mt-2 bg-white rounded-[0.9375rem] shadow-[0_0.625rem_1.875rem_0_rgba(28,43,36,0.1)] p-6 duration-300 ${isMenuOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2 pointer-events-none"}`}
      >
        <nav aria-label="メインメニュー（スマートフォン）">
          <ul className="flex flex-col">
            {NAV_ITEMS.map((item) => (
              <li key={item.href} className="border-b border-(--color-sub)/20">
                <Link href={item.href} onClick={closeMenu} className="block py-4 text-sm font-bold">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-6">
          {authButtons(true)}
        </div>
      </div>
    </header>
  )
}