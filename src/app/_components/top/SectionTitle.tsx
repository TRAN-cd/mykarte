
type Props = {
  en: string
  children: React.ReactNode
}

export const SectionTitle = ({ en, children }: Props) => (
  <div className="flex flex-col items-center gap-2 pb-10 md:pb-12.5">
    <p aria-hidden="true" className="font-en font-extrabold text-[3.5rem] md:text-[5rem] leading-none text-(--color-lp-bg) [-webkit-text-stroke:0.125rem_#7BAF97] [paint-order:stroke_fill]">{en}</p>
    <h2 className="flex items-start text-[1.625rem] md:text-[2.5rem] font-extrabold leading-none">{children}</h2>
  </div>
)