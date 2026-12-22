import { RoadmapIcon } from "./icons/RoadmapIcon"

type Props = {
  showLabel?: boolean
}

export function RoadmapLink({ showLabel = false }: Props){


  return (
    <li className="rounded-[10px] duration-300 text-(--color-text) hover:text-(--color-sub)">
      <a
        href="https://surf-fear-af2.notion.site/my-43d8821f49ae80bb9acbc235e8306700"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="開発ロードマップ"
        className={`flex w-full items-center gap-2.5 p-2.5 duration-300 ${showLabel ? "" : "max-lg:justify-center"}`}
      >
        <RoadmapIcon className="w-5"/>
        <span className={`font-medium text-sm ${showLabel ? "" : "max-lg:hidden"}`}>開発ロードマップ</span>
      </a>
    </li>
  )
}