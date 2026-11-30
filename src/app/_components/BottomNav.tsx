'use client'

import Link from "next/link";
import { usePathname } from "next/navigation";
import { HomeIcon } from "@/app/_components/icons/HomeIcon";
import { RecordIcon } from "@/app/_components/icons/RecordIcon";
import { RecordsIcon } from "@/app/_components/icons/RecordsIcon";
import { CategoryIcon } from "@/app/_components/icons/CategoryIcon";
import { SettingIcon } from "@/app/_components/icons/SettingIcon";
import { useIsGuest } from "@/app/_hooks/useIsGuest";

const NAV_ITEMS = [
  { href: "/mykarte", icon: HomeIcon, label: "ホーム" },
  { href: "/mykarte/records", icon: RecordsIcon, label: "記録一覧" },
  { href: "/mykarte/records/new", icon: RecordIcon, label: "新規記録", isPrimary: true },
  { href: "/mykarte/categories", icon: CategoryIcon, label: "カテゴリー" },
  { href: "/mykarte/settings", icon: SettingIcon, label: "設定", isGuestDisabled: true },
];

// SidebarLinkと同じ判定（完全一致で判定するページ）
const EXACT_MATCH_PATHS = ["/mykarte", "/mykarte/records/new"];

export const BottomNav = () => {
  const pathname = usePathname();
  const { isGuest, isLoading } = useIsGuest();

  const checkIsActive = (href: string) =>
    EXACT_MATCH_PATHS.includes(href)
      ? pathname === href
      : pathname.startsWith(href) && !EXACT_MATCH_PATHS.includes(pathname);

  return (
    <nav className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-(--color-sub)/20 pb-[env(safe-area-inset-bottom)]">
      <ul className="grid grid-cols-5 h-16">
        {NAV_ITEMS.map(({ href, icon: Icon, label, isPrimary, isGuestDisabled }) => {
          const isActive = checkIsActive(href);

          // 真ん中の「新規記録」：緑の丸で強調
          if (isPrimary) {
            return (
              <li key={href} className="flex justify-center">
                <Link
                  href={href}
                  aria-label={label}
                  className="-mt-3 w-14 h-14 flex justify-center items-center rounded-full bg-(--color-primary) text-white shadow-[0px_6px_20px_0px_rgba(26,153,96,0.3)] duration-300 active:scale-95"
                >
                  <Icon className="w-6" />
                </Link>
              </li>
            );
          }

          // ゲストの「設定」：押せない状態で薄く表示（読み込み中も押せないようにする）
          if (isGuestDisabled && (isGuest || isLoading)) {
            return (
              <li key={href}>
                <span
                  aria-disabled="true"
                  className="h-full flex flex-col justify-center items-center gap-1 opacity-40 cursor-not-allowed"
                >
                  <Icon className="w-6 text-(--color-muted)" />
                  <span className="text-[10px] font-medium">{label}</span>
                </span>
              </li>
            );
          }

          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={isActive ? "page" : undefined}
                className="h-full flex flex-col justify-center items-center gap-1"
              >
                <Icon className={`w-6 ${isActive ? "text-(--color-primary)" : "text-(--color-muted)"}`} />
                <span className={`text-[10px] font-medium ${isActive ? "text-(--color-primary)" : ""}`}>
                  {label}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};