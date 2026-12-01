'use client'

import { useRouter } from "next/navigation";

type Props = {
  children: React.ReactNode
}

export const RecordModal = ({ children }: Props) => {
  const router = useRouter();

  return (
    <div
      onClick={() => router.back()}
      className="fixed inset-0 z-50 bg-black/30 flex items-center justify-center md:p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-(--color-bg) w-full h-full overflow-y-auto pt-5 pb-[calc(2rem+env(safe-area-inset-bottom))] md:p-8 md:rounded-[20px] md:max-w-3xl md:h-auto md:max-h-[90vh]"
      >
        {children}
      </div>
    </div>
  )
}