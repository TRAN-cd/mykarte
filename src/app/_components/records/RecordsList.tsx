'use client'

import { PageHeader } from "@/app/_components/PageHeader";
import { RecordIcon } from "@/app/_components/icons/RecordIcon";
import { useFetch } from "@/app/_hooks/useFetch";
import type { GetCategoryResponse } from "@/app/_type/GetCategoryResponse";
import Image from "next/image";
import { SevereIcon } from "@/app/_components/icons/SevereIcon";
import { ArrowIcon } from "@/app/_components/icons/ArrowIcon";
import Link from "next/link";
import { DeleteIcon } from "@/app/_components/icons/DeleteIcon";
import { RecordResponse } from "@/app/api/records/route";
import { RecordType, TimeZone } from "@/generated/prisma/enums";
import { MildIcon } from "@/app/_components/icons/MildIcon";
import { ModerateIcon } from "@/app/_components/icons/ModerateIcon";
import { HospitalIcon } from "@/app/_components/icons/HospitalIcon";
import { handleApiError } from "@/app/_libs/handleApiError";
import { apiFetch } from "@/app/_libs/apiFetch";
import { useSearchParams, useRouter } from "next/navigation";
import { formatDate } from "@/app/_libs/formatDate";

const displayRecordType = (type: RecordType) => {
  switch (type) {
    case "DAILY":
      return { icon: RecordIcon, label: "日常の記録" };
    case "MEDICAL":
      return { icon: HospitalIcon, label: "診療の内容" };
    default:
      throw new Error("不正なrecordTypeの値です。");
  }
}

const displaySeverityLevel = (level: number | null) => {
  switch (level) {
    case 1:
      return {
        label: "軽度",
        icon: MildIcon,
        className: "w-fit flex items-center gap-1 text-xs py-0.5 px-1.5 border rounded-xl text-(--color-primary) font-medium border-(--color-primary) bg-(--color-bg)"
      };
    case 2:
      return {
        label: "中等度",
        icon: ModerateIcon,
        className: "w-fit flex items-center gap-1 text-xs py-0.5 px-1.5 border rounded-xl text-[#D97706] font-medium border-[#D97706] bg-[#FFF4E5]"
      };
    case 3:
      return {
        label: "重度",
        icon: SevereIcon,
        className: "w-fit flex items-center gap-1 text-xs py-0.5 px-1.5 border rounded-xl text-(--color-danger) font-medium border-(--color-danger) bg-(--color-danger-bg)"
      };
    case 0:
      return {
        label: "該当なし",
        icon: null,
        className: "w-fit flex items-center gap-1 text-xs py-0.5 px-1.5 border rounded-xl text-(--color-primary)  font-medium border-(--color-primary)  bg-(--color-bg)"
      };
    case null:
      return {
        label: "",
        icon: null,
        className: ""
      };
    default:
      throw new Error("不正なseverityLevelの値です。");
  }
}

const convertTimeZone = (tz: TimeZone) => {
  switch (tz) {
    case "MORNING":
      return "朝";
    case "AFTERNOON":
      return "昼";
    case "EVENING":
      return "夕";
    case "NIGHT":
      return "夜";
    case "ALL_DAY":
      return "終日";
    default:
      throw new Error("不正なTimeZoneの値です。");
  }
}

export default function RecordsList() {
  // カテゴリー取得
  const { data: categoriesData } = useFetch<GetCategoryResponse>("/api/categories/")
  const categories = categoriesData?.categories || []

  // URL・フィルター
  const router = useRouter();
  //現在のURLのクエリパラメータ(?category=22のような部分)を、読み取り専用の形で取得
  const searchParams = useSearchParams()
  //searchParamsから、category, type, periodの値をそれぞれ取り出す
  const paramCategory = searchParams.get("category") ?? "allCategories"
  const paramRecordType = searchParams.get("type") ?? "allRecordType"
  const paramPeriod = searchParams.get("period") ?? "allPeriod"

  type ParamName = "category" | "type" | "period"

  const updateParam = (name: ParamName, value: string) => {
    // 現在のsearchParamsの内容をコピーして、編集可能な新しいオブジェクトnewParamsを作成
    const newParams = new URLSearchParams(searchParams)
    if (value.startsWith("all")) {
      newParams.delete(name)
    } else {
      newParams.set(name, value)
    }
    const newParamsString = newParams.toString()
    router.push(`/mykarte/records${newParamsString ? "?" + newParamsString : ""}`)
  }

  const urlParams = searchParams.toString()

  // 記録データ取得
  const { data: recordsData, error, isLoading, mutate } = useFetch<RecordResponse>(`/api/records${urlParams ? "?" + urlParams : ""}`);
  const records = recordsData?.records || []

  // 削除処理
  const handleDelete = async (id: number) => {
    try {
      const isConfirmed = confirm("削除しますか？")
      if (!isConfirmed) {
        return false
      } else {
        await apiFetch.del(`/api/records/${id}`)
        mutate()
      }
    } catch (error) {
      handleApiError(error, "記録の削除に失敗しました。")
    }
  }

  if (isLoading) return (
    <div className="px-3 md:px-6 md:py-5">
      <p className="text-sm text-(--color-sub) text-center py-10">読み込み中...</p>
    </div>
  );

  if (error) return (
    <div className="px-3 md:px-6 md:py-5">
      <p className="text-sm text-(--color-danger) text-center py-10 bg-(--color-danger-bg) rounded-[5px] border border-(--color-danger)">
        記録の取得に失敗しました。
      </p>
    </div>
  );

  return (
    <div className="px-3 md:px-6 md:py-5 w-full">
      <PageHeader pageTitle="記録一覧" />

      <p className="text-xs pb-2 text-(--color-primary)">カテゴリーや期間から絞り込み</p>
      <div className="grid grid-cols-2 gap-2 md:flex md:gap-3 mb-3">
        <div className="relative col-span-2 md:max-w-46 w-full">
          <Image src="/images/shared/icon_arrow02.svg" alt="" width="16" height="16" className="absolute top-1/2 -translate-y-1/2 right-3 pointer-events-none" />
          <label htmlFor="category-select"></label>
          <select
            id="category-select"
            value={paramCategory}
            onChange={(e) => updateParam("category", e.target.value)}
            className="w-full bg-(--color-card-bg) border border-(--color-sub) rounded-[10px] pl-3 pr-8 py-2 text-[10px] appearance-none truncate"
          >
            <option value="allCategories">全てのカテゴリー</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>{cat.name}</option>
            ))}
          </select>
        </div>

        <div className="relative md:max-w-46 w-full">
          <Image src="/images/shared/icon_arrow02.svg" alt="" width="16" height="16" className="absolute top-1/2 -translate-y-1/2 right-3 pointer-events-none" />
          <label htmlFor="recordType-select"></label>
          <select
            id="recordType-select"
            value={paramRecordType}
            onChange={(e) => updateParam("type", e.target.value)}
            className="w-full bg-(--color-card-bg) border border-(--color-sub) rounded-[10px] pl-3 pr-8 py-2 text-[10px] appearance-none truncate"
          >
            <option value="allRecordType">すべての記録タイプ</option>
            <option value="daily">日常の記録</option>
            <option value="medical">診療の内容</option>
          </select>
        </div>

        <div className="relative md:max-w-46 w-full">
          <Image src="/images/shared/icon_arrow02.svg" alt="" width="16" height="16" className="absolute top-1/2 -translate-y-1/2 right-3 pointer-events-none" />
          <label htmlFor="period-select"></label>
          <select
            id="period-select"
            value={paramPeriod}
            onChange={(e) => updateParam("period", e.target.value)}
            className="w-full bg-(--color-card-bg) border border-(--color-sub) rounded-[10px] pl-3 pr-8 py-2 text-[10px] appearance-none truncate"
          >
            <option value="allPeriod">全期間</option>
            <option value="2weeks">直近2週間</option>
            <option value="1month">直近1ヶ月</option>
            <option value="2months">直近2ヶ月</option>
            <option value="3months">直近3ヶ月</option>
            <option value="thisYear">今年</option>
            <option value="lastYear">昨年</option>
          </select>
        </div>
      </div>

      <ul className="flex flex-col gap-3">
        {records.length === 0 ? (
          <li className="flex flex-col items-center">
            <p className="text-sm text-(--color-sub) text-center py-10">
              該当する記録がありません。
            </p>
            <Image src="/images/avatar/thinking.png" alt="" width="100" height="100" />
          </li>
        ) : (
          records.map((elem) => {
            const category = categories.find((cat) => cat.id === elem.recordCategories[0].categoryId);
            const recordTypeInfo = displayRecordType(elem.recordType)
            const RecordTypeIcon = recordTypeInfo.icon
            const severityInfo = displaySeverityLevel(elem.severityLevel)
            const SeverityIcon = severityInfo.icon

            return (
              <li key={elem.id} className="relative bg-white p-5 rounded-[10px] border border-transparent shadow-none duration-300 hover:border-(--color-primary) hover:shadow-[0px_10px_50px_0px_rgba(28,43,36,0.1)]">
                <div className="flex items-center gap-4 pb-4">
                  <p className="font-en text-sm font-medium">{formatDate(elem.recordAt)}</p>
                  <div className="flex items-center gap-1.5">
                    <RecordTypeIcon className="transition-colors w-3.5 text-(--color-primary) -mb-0.75" />
                    <p className="text-xs font-medium">{recordTypeInfo.label}</p>
                  </div>
                </div>
                <div className="flex">
                  <div className="flex flex-col gap-2.5 max-w-22.5 w-full py-2.5 pr-2.5 border-r border-(--color-sub)/20">
                    <p className="w-fit bg-(--color-bg) px-2 py-0.5 rounded-xl border border-(--color-primary) text-[10px] font-medium text-(--color-primary)">
                      {category?.name ?? "選択なし"}
                    </p>
                    {elem.severityLevel !== null &&
                      <div className={severityInfo.className}>
                        {SeverityIcon && <SeverityIcon className="w-3" />}
                        <span>{severityInfo.label}</span>
                      </div>
                    }
                    {
                      elem.recordTimeZones.length > 0 &&
                      <ul className="flex flex-wrap gap-1.5">
                        {
                          elem.recordTimeZones.map((tz) => (
                            <li key={tz.id} className="inline-block bg-(--color-bg) px-2 py-0.5 rounded-xl border border-(--color-primary) text-[10px] font-medium text-(--color-primary)">{convertTimeZone(tz.timeZone)}</li>
                          ))
                        }
                      </ul>
                    }
                  </div>
                  <div className="flex flex-col gap-3 py-2.5 pl-2.5 md:pr-10">
                    <p className="text-sm font-medium">{elem.content}</p>
                    <div className="w-fit flex flex-col gap-1.5 bg-(--color-card-bg) px-4 py-2.5 rounded-[10px]">
                      <dl className="flex gap-1.5 text-[10px] font-medium">
                        <dt className="text-(--color-sub) whitespace-nowrap">対処</dt>
                        <dd>{elem.treatment ? elem.treatment : "-"}</dd>
                      </dl>
                      <dl className="flex gap-1.5 text-[10px] font-medium">
                        <dt className="text-(--color-sub)">次回受診日</dt>
                        <dd className="font-en">
                          {elem.nextVisit ? formatDate(elem.nextVisit) : "-"}
                        </dd>
                      </dl>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end mt-3 md:mt-0 md:absolute md:right-5 md:bottom-5">
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => handleDelete(elem.id)}
                      className="block w-7 h-7 bg-white rounded-[50%] border border-(--color-text)/20 duration-300 hover:border-(--color-danger) hover:bg-(--color-danger-bg) group cursor-pointer">
                      <div className="h-full flex justify-center items-center">
                        <DeleteIcon className="text-(--color-text) w-3 h-3 duration-300 group-hover:text-(--color-danger)" />
                      </div>
                    </button>
                    <Link href={`/mykarte/records/${elem.id}`} className="block w-7 h-7 bg-(--color-primary) border border-transparent rounded-[50%] duration-300 hover:bg-white hover:border-(--color-primary) group">
                      <div className="h-full flex justify-center items-center">
                        <ArrowIcon className="text-white w-2 h-2.75 -mr-0.5 duration-300 group-hover:text-(--color-primary)" />
                      </div>
                    </Link>
                  </div>
                </div>
              </li>
            )
          })
        )}
      </ul>
    </div>
  )
}