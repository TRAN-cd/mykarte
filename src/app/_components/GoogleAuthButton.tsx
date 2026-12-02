import { supabase } from "@/app/_libs/supabase";
import Image from "next/image";
const appUrl = process.env.NEXT_PUBLIC_APP_URL;

type Props = {
  label: string
  disabled?: boolean
}

export const GoogleAuthButton = ({label, disabled}: Props) => {

  const handleGoogleLogin = async () => {
    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${appUrl}/callback/google`
      },
    })
  }

  return (
    <div className="flex justify-center items-center gap-6">
      <button
        type="button"
        onClick={handleGoogleLogin}
        className="flex justify-center items-center gap-3 w-full border border-(--color-sub) px-4 py-1.75 rounded-[5px] enabled:hover:opacity-70 duration-300 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
        disabled={disabled}
      >
        <Image src="/icons/google.png" alt="" width={30} height={26} />
        <span className="whitespace-nowrap">{label}</span>
      </button>
    </div>
  )
}