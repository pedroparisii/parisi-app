import { FiArrowUpRight } from 'react-icons/fi'
import type { education } from '../data'

export default function EducationCard({ item }: { item: (typeof education)[number] }) {
  const { school, course, period, logo, href } = item
  const Tag = href ? 'a' : 'article'

  return (
    <Tag
      {...(href && { href, target: '_blank', rel: 'noreferrer' })}
      className="group select-none flex items-center gap-4 rounded-2xl border border-line bg-surface px-5 py-4 transition-colors hover:border-border"
    >
      {/* Fundo branco fixo: a logo tem partes brancas e precisa dele também no tema escuro. */}
      <span className="size-12 shrink-0 rounded-[10px] border border-line ">
        <img src={logo} alt="" className="size-full rounded-[10px] object-contain" />
      </span>

      <div className="flex min-w-0 flex-1 flex-col gap-x-4 gap-y-0.5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 flex-col gap-0.5">
          <h3 className="text-[15px] leading-snug font-semibold">{school}</h3>
          <span className="text-sm text-body">{course}</span>
        </div>
        <span className="shrink-0 font-mono text-xs text-subtle">{period}</span>
      </div>

      {href && (
        <FiArrowUpRight
          aria-hidden
          className="hidden size-4 shrink-0 text-subtle transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink sm:block"
        />
      )}
    </Tag>
  )
}
