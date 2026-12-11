"use client";

import Image, { getImageProps } from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/app/_libs/supabase";
import { useGuestLogin } from "@/app/_hooks/useGuestLogin";

export default function Mv() {
  const { guestLogin, isGuestLoggingIn, guestLoginError } = useGuestLogin();
  // const router = useRouter();
  // const [isGuestLoggingIn, setIsGuestLoggingIn] = useState(false);
  // const [guestLoginError, setGuestLoginError] = useState<string | null>(null);

  // const handleGuestLogin = async () => {
  //   setIsGuestLoggingIn(true);
  //   setGuestLoginError(null);
  //   try {
  //     const response = await fetch("/api/guest-login", { method: "POST" });
  //     if (!response.ok) throw new Error();

  //     const { accessToken, refreshToken } = await response.json();
  //     const { error } = await supabase.auth.setSession({
  //       access_token: accessToken,
  //       refresh_token: refreshToken,
  //     });
  //     if (error) throw error;

  //     router.push("/mykarte");
  //   } catch {
  //     setGuestLoginError(
  //       "ゲストログインに失敗しました。時間をおいて再度お試しください。"
  //     );
  //   } finally {
  //     setIsGuestLoggingIn(false);
  //   }
  // };

  const common = {
    alt: "myカルテのホーム画面",
    loading: "eager" as const,
    fetchPriority: "high" as const,
  };

  const {
    props: { srcSet: pcSrcSet },
  } = getImageProps({
    ...common,
    src: "/images/top/mv_app_pc.png",
    width: 626,
    height: 468,
  });

  const {
    props: { srcSet: spSrcSet, ...spProps },
  } = getImageProps({
    ...common,
    src: "/images/top/mv_app_sp.png",
    width: 200,
    height: 430,
  });

  return (
    <section id="mv" className="flex flex-col md:flex-row items-center gap-8 md:gap-20 w-full md:w-290 mx-auto pt-25 md:pt-40">
      <div className="flex flex-col-reverse md:flex-col items-center">
        <div className="flex flex-col items-center gap-5 md:gap-6">
          <div className="flex flex-col items-center gap-2.5 md:gap-2">
            <p className="text-15 md:text-2xl text-center font-bold leading-[1.8]">
              手軽に記録して、手軽に振り返る。
              <br />
              健康記録アプリ
            </p>
            <h2>
              <Image
                src="/images/top/mv_ttl.svg"
                width={352}
                height={72}
                alt="myカルテ"
                className="w-72.5 md:w-88 h-auto"
                preload
              />
            </h2>
          </div>

          <div className="flex flex-col items-center gap-5 md:gap-3">
            <ul className="flex gap-5">
              <li>
                <Link
                  href="/signup"
                  className="block rounded-[0.3125rem] py-2 px-5 whitespace-nowrap font-bold text-sm tracking-wider text-center border md:border-2 duration-300 bg-(--color-primary) text-white border-transparent hover:bg-transparent hover:text-(--color-primary) hover:border-(--color-primary)"
                >
                  無料登録
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={guestLogin}
                  disabled={isGuestLoggingIn}
                  className="block rounded-[0.3125rem] py-2 px-5 whitespace-nowrap font-bold text-sm tracking-wider text-center border md:border-2 duration-300 cursor-pointer bg-(--color-bg) text-(--color-primary) border-(--color-primary) hover:bg-(--color-primary) hover:text-white disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isGuestLoggingIn ? "ログイン中…" : "ゲストとしてログイン"}
                </button>
              </li>
            </ul>
            {guestLoginError && (
              <p role="alert" className="text-xs text-(--color-danger)">
                {guestLoginError}
              </p>
            )}
          </div>
        </div>

        <Image
          src="/images/top/mv_img.png"
          width={450}
          height={342}
          alt=""
          className="w-87.5 md:w-112.5 h-auto mb-7.5 md:mt-10 md:mb-0"
          preload
        />
      </div>
      <div className="relative after:absolute after:z-0 after:-right-20 after:-bottom-10 md:after:-bottom-20 after:w-47.5 md:after:w-100 after:h-39 md:after:h-80 after:bg-[url('/images/top/shape01.svg')] after:bg-contain after:bg-no-repeat">
        <picture>
          <source media="(min-width: 768px)" srcSet={pcSrcSet} />
          <img
            {...spProps}
            srcSet={spSrcSet}
            className="w-50 md:w-156.5 h-auto drop-shadow-[0_0.625rem_2.5rem_rgba(240,160,100,0.25)] relative z-1"
          />
        </picture>
      </div>
    </section>
  );
}
