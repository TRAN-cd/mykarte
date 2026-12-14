import RecordsList from "@/app/_components/records/RecordsList";
import { Suspense } from "react";


export default function RecordsPage() {
  return (
    <Suspense
      fallback={
        <div className="px-3 md:px-6 md:py-5">
          <p className="text-sm text-(--color-sub) text-center py-10">読み込み中...</p>
        </div>
      }
    >
      <RecordsList />
    </Suspense>
  )
}