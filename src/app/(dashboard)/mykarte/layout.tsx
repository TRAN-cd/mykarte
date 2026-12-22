'use client'

import Image from "next/image";
import { useRouteGuard } from "@/app/_hooks/useRouteGuard";
import { HomeIcon } from "@/app/_components/icons/HomeIcon";
import { RecordIcon } from "@/app/_components/icons/RecordIcon";
import { RecordsIcon } from "@/app/_components/icons/RecordsIcon";
import { CategoryIcon } from "@/app/_components/icons/CategoryIcon";
import { SettingIcon } from "@/app/_components/icons/SettingIcon";
import { SidebarLink } from "@/app/_components/SidebarLink";
import { LogoutButton } from "@/app/_components/LogoutButton";
import { SidePanel } from "@/app/_components/SidePanel";
import { useIsGuest } from "@/app/_hooks/useIsGuest";
import { BottomNav } from "@/app/_components/BottomNav";
import { SpHeader } from "@/app/_components/SpHeader";
import { RoadmapLink } from "@/app/_components/RoadmapLink";


const SIDEBAR_ITEMS = [
  { href: "/mykarte", icon: HomeIcon, label: "ホーム" },
  { href: "/mykarte/records/new", icon: RecordIcon, label: "新規記録" },
  { href: "/mykarte/records", icon: RecordsIcon, label: "記録一覧" },
  { href: "/mykarte/categories", icon: CategoryIcon, label: "カテゴリー" },
];

export default function DashboardLayout({
  children,
  modal
}: Readonly<{
  children: React.ReactNode;
  modal: React.ReactNode;
}>) {

  useRouteGuard()

  const { isGuest, isLoading } = useIsGuest()

  return (
    <div className="flex flex-col flex-1 bg-[url('/images/shared/bg.webp')] bg-no-repeat bg-cover bg-fixed">
      <main className="flex-1">
        <SpHeader />
        <div className="md:flex md:justify-center md:items-center md:px-5 md:h-screen">
          <div className="max-w-[1300px] w-full mx-auto  md:h-[90vh] md:bg-(--color-bg)/50 md:rounded-[30px] md:shadow-[0px_4px_30px_0px_rgba(26,153,96,0.04)] md:p-[15px]">
            <div className="flex md:h-full">
              <div className="hidden md:flex max-w-[224px] max-lg:max-w-[80px] w-full flex-col gap-10.5 duration-300">
                <div className="flex justify-center pt-7.5 max-lg:hidden duration-300">
                  <Image src="/images/shared/logo.svg" alt="myカルテ" width="88" height="30" />
                </div>
                <div className="flex justify-center pt-7.5 lg:hidden ml-[-10px] duration-300">
                  <Image src="/images/shared/logo_mark.svg" alt="myカルテ" width="30" height="30" />
                </div>
                <div className="flex flex-col justify-between h-full">
                  <div>
                    <ul className="ml-1.25 mr-5">
                      {SIDEBAR_ITEMS.map((item) => (
                        <SidebarLink key={item.href} href={item.href} icon={item.icon} label={item.label} />
                      ))}
                    </ul>
                    {!isGuest && !isLoading && (
                      <ul className="ml-1.25 mr-5 mt-6 pt-6 border-t border-(--color-sub)">
                        <SidebarLink href="/mykarte/settings" icon={SettingIcon} label="設定" />
                      </ul>
                    )}
                  </div>
                  <ul className="ml-1.25 mr-5 mt-6">
                    <RoadmapLink />
                    <LogoutButton />
                  </ul>
                </div>
              </div>
              <div className="w-full flex md:bg-white/50 md:rounded-[15px]">
                <div className="flex-1 pb-24 md:pb-0 md:overflow-y-auto">
                  {children}
                  {modal}
                </div>
                <SidePanel />
              </div>
            </div>
          </div>
        </div>

      </main>
      <BottomNav />
    </div>
  );
}
