'use client'

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { UserInfoCard } from "@/app/_components/UserInfoCard";
import { LogoutButton } from "@/app/_components/LogoutButton";
import { SettingIcon } from "@/app/_components/icons/SettingIcon";
import { useIsGuest } from "@/app/_hooks/useIsGuest";
import { RoadmapLink } from "@/app/_components/RoadmapLink";

export const UserMenu = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const { isGuest, isLoading } = useIsGuest();

  // メニューの外をクリック、またはEscキーで閉じる
  useEffect(() => {
    if (!isMenuOpen) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setIsMenuOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsMenuOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMenuOpen]);

  return (
    <div ref={menuRef} className="relative flex justify-end">
      <button
        type="button"
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        aria-label="アカウントメニュー"
        aria-haspopup="menu"
        aria-expanded={isMenuOpen}
        className="cursor-pointer duration-300 hover:opacity-70"
      >
        <UserInfoCard />
      </button>

      {isMenuOpen && (
        <ul
          role="menu"
          className="absolute right-0 top-full mt-2 w-46 z-50 bg-white rounded-[10px] border border-(--color-sub)/30 shadow-[0px_10px_30px_0px_rgba(28,43,36,0.1)] p-2"
        >
          <li>
            {isGuest || isLoading ? (
              // ゲスト：押せない状態で薄く表示
              <span
                aria-disabled="true"
                className="flex items-center gap-2.5 p-2.5 opacity-40 cursor-not-allowed"
              >
                <SettingIcon className="w-5" />
                <span className="font-medium text-sm">設定</span>
              </span>
            ) : (
              <Link
                href="/mykarte/settings"
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center gap-2.5 p-2.5 rounded-[10px] duration-300 hover:text-(--color-sub)"
              >
                <SettingIcon className="w-5" />
                <span className="font-medium text-sm">設定</span>
              </Link>
            )}
          </li>
          <RoadmapLink showLabel />
          <LogoutButton showLabel />
        </ul>
      )}
    </div>
  );
};