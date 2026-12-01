'use client'

import { useState } from "react"
import { StarIcon } from "./icons/StarIcon"
import Image from "next/image"
import { subMonths, format, subWeeks, subYears } from "date-fns";
import { apiFetch } from "../_libs/apiFetch";
import { CheckIcon } from "./icons/CheckIcon";
import DatePicker from "react-datepicker"
import "react-datepicker/dist/react-datepicker.css"
import { ja } from "date-fns/locale";
import { CustomDateInput } from "@/app/_components/CustomDateInput";
import type { GetAiSummariesResponse } from "../api/ai-summaries/route"
import { useFetch } from "../_hooks/useFetch";
import { useIsGuest } from "../_hooks/useIsGuest";

export interface AiSummaryPeriods {
  startDate: string;
  endDate: string;
}

export interface AiSummaryContents {
  aiSummary: {
    id: number;
    content: string
  }
}

interface Props {
  onOpenHistory: () => void
}

const PERIOD_PRESETS = [
  { label: "1週間", getStartDate: (today: Date) => subWeeks(today, 1) },
  { label: "2週間", getStartDate: (today: Date) => subWeeks(today, 2) },
  { label: "1ヶ月", getStartDate: (today: Date) => subMonths(today, 1) },
  { label: "3ヶ月", getStartDate: (today: Date) => subMonths(today, 3) },
  { label: "1年", getStartDate: (today: Date) => subYears(today, 1) },
]

export const AiSummaryCard = ({ onOpenHistory }: Props) => {
  const [isGenerating, setIsGenerating] = useState(false)
  const [aiSummary, setAiSummary] = useState<AiSummaryContents["aiSummary"] | null>(null)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [isUpdating, setIsUpdating] = useState(false)
  const [startDate, setStartDate] = useState<Date>(subMonths(new Date(), 1))
  const [endDate, setEndDate] = useState<Date>(new Date())
  const [isPeriodOpen, setIsPeriodOpen] = useState(false)
  const [selectedPreset, setSelectedPreset] = useState<string | null>("1ヶ月")
  const [isHelpOpen, setIsHelpOpen] = useState(false)
  const { mutate } = useFetch<GetAiSummariesResponse>("/api/ai-summaries")
  const { isGuest } = useIsGuest()

  const handleGenerate = async () => {
    setIsGenerating(true)
    setErrorMessage(null)

    try {
      const response = await apiFetch.post<AiSummaryPeriods, AiSummaryContents>("/api/ai-summaries", {
        startDate: format(startDate, "yyyy-MM-dd"),
        endDate: format(endDate, "yyyy-MM-dd")
      })
      if (response)
        setAiSummary(response.aiSummary)
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "要約の生成に失敗しました。"
      )
    } finally {
      setIsGenerating(false)
    }
  }

  const handleAction = async (action: "save" | "cancel") => {
    if (!aiSummary) return

    setIsUpdating(true)
    setErrorMessage(null)
    try {
      await apiFetch.put(`/api/ai-summaries/${aiSummary.id}`, { action })
      setAiSummary(null)
      if (action === "save") mutate()
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "保存またはキャンセルに失敗しました。"
      )
    } finally {
      setIsUpdating(false)
    }
  }

  const handleSelectPreset = (preset: (typeof PERIOD_PRESETS)[number]) => {
    const today = new Date()
    setEndDate(today)
    setStartDate(preset.getStartDate(today))
    setSelectedPreset(preset.label)
    setErrorMessage(null)
  }

  const isSameYear = startDate.getFullYear() === endDate.getFullYear();
  const dateFormat = isSameYear ? "M/d" : "yyyy/M/d";


  return (
    <div className="pb-3 border-b border-(--color-sub)/20 md:pb-0 md:border-b-0">
      <div className="bg-linear-to-br from-[#D6F2E5] to-[#E8F8F0] border-2 border-(--color-primary) px-5 py-6 rounded-[20px] shadow-[0px_10px_50px_0px_rgba(28,43,36,0.1)]">

        <button
          type="button"
          onClick={handleGenerate}
          disabled={isGenerating || aiSummary !== null}
          className="w-full flex items-center gap-4 text-left duration-300 cursor-pointer enabled:hover:opacity-70 disabled:cursor-not-allowed"
        >
          <StarIcon className="text-(--color-primary) transition-colors max-w-10" />
          <div className="text-(--color-primary) flex flex-col gap-1">
            <p className="text-xl font-bold">AI要約する</p>
            <p className="text-xs">
              {format(startDate, dateFormat)}〜{format(endDate, dateFormat)}の体調を要約します
            </p>
          </div>
        </button>

        {isGenerating && <p className="pt-3 text-sm font-medium motion-safe:animate-pulse">要約を生成中…</p>}
        {errorMessage && <p className="pt-3 text-sm font-medium text-(--color-danger)">{errorMessage}</p>}
        {aiSummary && (
          <div>
            <p className="pt-3 text-sm font-medium whitespace-pre-wrap">{aiSummary.content}</p>
            <p className="pt-2 text-[10px] text-(--color-sub)">※AIによる要約です。医療アドバイスや診断ではありません。</p>
            <div className="pt-3 w-full flex justify-center gap-3">
              <button
                type="button"
                onClick={() => handleAction("cancel")}
                disabled={isUpdating}
                className="text-[13px] flex justify-center items-center text-(--color-primary) bg-white py-2.5 px-5 border border-(--color-sub) rounded-[5px] duration-300 hover:opacity-70 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              >
                キャンセル
              </button>
              <button
                type="button"
                onClick={() => handleAction("save")}
                disabled={isUpdating}
                className="text-[13px] flex justify-center items-center gap-1 text-white bg-(--color-primary) py-2.5 px-5 border border-(--color-primary) rounded-[5px] duration-300 hover:opacity-70 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed "
              >
                <CheckIcon className="w-3 duration-300" />
                <span className="text-[13px] font-medium leading-0 duration-300">
                  保存する
                </span>
              </button>
            </div>
          </div>

        )}
      </div>

      {/* 1行目：SPは左に期間変更・?、右に過去のAI要約 ／ PCは右寄せ */}
      <div className="flex justify-between md:justify-end items-center gap-3 md:gap-4 py-3">
        <div className="flex items-center gap-2 md:gap-4">
          <button
            type="button"
            onClick={() => setIsPeriodOpen(!isPeriodOpen)}
            aria-expanded={isPeriodOpen}
            className="flex items-center gap-1 duration-300 cursor-pointer hover:opacity-70"
          >
            <span className="text-xs font-medium text-(--color-primary) whitespace-nowrap">
              <span className="md:hidden">期間を変更</span>
              <span className="hidden md:inline">指定する期間を変更</span>
            </span>
            <Image src="/images/shared/icon_sort.svg" alt="" width="18" height="18" />
          </button>
          <button
            type="button"
            onClick={() => setIsHelpOpen(!isHelpOpen)}
            aria-label="AI要約についての説明"
            aria-expanded={isHelpOpen}
            className="cursor-pointer duration-300 hover:opacity-70"
          >
            <Image src="/images/shared/icon_help.svg" alt="" width="24" height="24" className="w-4.5 h-4.5 md:w-6 md:h-6" />
          </button>
        </div>

        {/* SPのみ */}
        <button
          type="button"
          onClick={onOpenHistory}
          className="md:hidden flex items-center gap-1 duration-300 cursor-pointer hover:opacity-70"
        >
          <Image src="/images/shared/icon_past.svg" alt="" width="16" height="16" />
          <span className="text-xs font-medium text-(--color-primary) whitespace-nowrap">過去のAI要約を確認する</span>
          <Image src="/images/shared/icon_arrow01.svg" alt="" width="14" height="14" />
        </button>
      </div>

      <div
        inert={!isHelpOpen}
        className={`bg-white rounded-[15px] overflow-hidden transition-all duration-300 ${isHelpOpen
          ? "max-h-40 opacity-100 mb-3 p-4 border border-(--color-sub)/30"
          : "max-h-0 opacity-0"
          }`}
      >
        <p className="text-xs text-(--color-primary)">AI要約は、記録した内容をもとにAIがまとめたものです。医療アドバイスや診断ではありません。体調の異変については、医療機関にご相談ください。<br />
          {isGuest
            ? "ゲストアカウントでの要約の作成は、ゲスト全体で1日5回までです。"
            : "要約の作成は月20回までです。"
          }
        </p>
      </div>

      <div
        inert={!isPeriodOpen}
        className={`bg-white rounded-[15px] flex flex-col gap-4 overflow-hidden transition-all duration-300 ${isPeriodOpen
          ? "max-h-96 opacity-100 mb-3 p-4 border border-(--color-sub)/30"
          : "max-h-0 opacity-0"
          }`}
      >
        <p className="text-xs text-(--color-primary)">要約したい期間を選択してください</p>
        <div className="flex flex-wrap gap-2">
          {PERIOD_PRESETS.map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => handleSelectPreset(preset)}
              className={`text-xs font-medium py-1 px-1.5 rounded-full border duration-300 cursor-pointer ${selectedPreset === preset.label
                ? "bg-(--color-primary) border-(--color-primary) text-white"
                : "bg-white border-(--color-sub) text-(--color-primary) hover:bg-(--color-bg)"
                }`}
              disabled={isGenerating || aiSummary !== null}
            >
              {preset.label}
            </button>
          ))}
        </div>
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2 text-xs text-(--color-primary)">
            <span className="mt-3">開始日</span>
            <DatePicker
              selected={startDate}
              onChange={(date: Date | null) => {
                if (!date) return
                setStartDate(date)
                setSelectedPreset(null)
                setErrorMessage(null)
              }}
              selectsStart
              startDate={startDate}
              endDate={endDate}
              maxDate={endDate}
              customInput={<CustomDateInput />}
              locale={ja}
              dateFormat="yyyy/MM/dd"
              disabled={isGenerating || aiSummary !== null}
            />
          </div>
          <div className="flex items-center gap-2 text-xs text-(--color-primary)">
            <span className="mt-3">終了日</span>
            <DatePicker
              selected={endDate}
              onChange={(date: Date | null) => {
                if (!date) return
                setEndDate(date)
                setSelectedPreset(null)
                setErrorMessage(null)
              }}
              selectsEnd
              startDate={startDate}
              endDate={endDate}
              minDate={startDate}
              maxDate={new Date()}
              customInput={<CustomDateInput />}
              locale={ja}
              dateFormat="yyyy/MM/dd"
              disabled={isGenerating || aiSummary !== null}
            />
          </div>
        </div>
      </div>

      {/* PCのみ */}
      <button
        type="button"
        onClick={onOpenHistory}
        className="hidden md:flex w-full justify-center items-center gap-1 pt-3 border-t border-(--color-sub)/20 duration-300 cursor-pointer hover:opacity-70"
      >
        <Image src="/images/shared/icon_past.svg" alt="" width="16" height="16" />
        <span className="text-xs font-medium text-(--color-primary)">過去のAI要約を確認する</span>
        <Image src="/images/shared/icon_arrow01.svg" alt="" width="14" height="14" />
      </button>
    </div>
  )
}