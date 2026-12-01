'use client'

import Image from "next/image";
import Link from "next/link";
import { UserMenu } from "@/app/_components/UserMenu";

export const SpHeader = () => {
  return (
    <header className="md:hidden flex justify-between items-center px-3 pt-5 pb-3">
      <Link href="/mykarte">
        <Image src="/images/shared/logo.svg" alt="myカルテ" width="88" height="30" />
      </Link>
      <UserMenu />
    </header>
  );
};