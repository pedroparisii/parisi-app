import type { CSSProperties, ReactNode } from 'react'

type Props = { title: string; count?: number; index?: number; children: ReactNode }

export default function Section({ title, count, index = 0, children }: Props) {
  return (
    <section className="rise flex flex-col gap-4" style={{ '--i': index } as CSSProperties}>
      <div className="flex items-center gap-3 font-mono text-xs text-subtle">
        <h2 className="font-medium tracking-widest uppercase">{title}</h2>
        <span className="h-px flex-1 bg-line" />
        {count !== undefined && <span>{String(count).padStart(2, '0')}</span>}
      </div>
      {children}
    </section>
  )
}
