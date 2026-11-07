import type { CSSProperties } from 'react'
import { FiArrowUpRight } from 'react-icons/fi'
import type { BadgeColor, Project } from '../data'
import AppleEmoji from './AppleEmoji'

const badgeColorClasses: Record<BadgeColor, string> = {
  blue: 'bg-accent-soft text-accent',
  yellow: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-950 dark:text-yellow-200',
  red: 'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-200',
  green: 'bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-200',
}

export default function ProjectCard({ project }: { project: Project }) {
  const { name, kind, description, href, badge, badgeColor = 'blue', stack } = project
  const Tag = href ? 'a' : 'article'

  return (
    <Tag
      {...(href && { href, target: '_blank', rel: 'noreferrer' })}
      className="group select-none flex flex-col gap-3.5 rounded-2xl border border-line bg-surface p-6 transition duration-200 hover:-translate-y-0.5 hover:border-border hover:shadow-[0_10px_24px_-14px_rgb(0_0_0/0.35)]"
    >
      <div className="flex items-center gap-3">
        {project.emoji ? (
          <span className="flex size-10 shrink-0 items-center justify-center rounded-[10px] bg-muted">
            <AppleEmoji
              name={project.emoji}
              size={22}
              className="transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-6"
            />
          </span>
        ) : (
          <img
            src={project.logo}
            alt=""
            width={40}
            height={40}
            draggable={false}
            className="size-10 shrink-0 rounded-[10px] object-cover transition-transform duration-200 group-hover:scale-105 group-hover:-rotate-3"
          />
        )}
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          <div className="flex items-center gap-2">
            <h3 className="truncate font-semibold">{name}</h3>
            {badge && (
              <span
                className={`rounded-full px-1.5 py-0.5 font-mono text-[10px] tracking-wider uppercase ${badgeColorClasses[badgeColor]}`}
              >
                {badge}
              </span>
            )}
          </div>
          <span className="text-[13px] text-subtle">{kind}</span>
        </div>
        {href && (
          <FiArrowUpRight
            aria-hidden
            className="size-4.5 -translate-x-1 translate-y-1 opacity-0 transition duration-200 group-hover:translate-0 group-hover:opacity-100 group-focus-visible:translate-0 group-focus-visible:opacity-100"
          />
        )}
      </div>

      <p className="flex-1 text-sm leading-relaxed text-body">{description}</p>

      <div className="stack-reveal">
        <div className="min-h-0 overflow-hidden">
          <ul className="flex flex-wrap gap-x-4 gap-y-1.5 border-t border-dashed border-line pt-3 font-mono text-xs text-subtle">
            {stack.map(({ name: techName, icon: Icon }, i) => (
              <li
                key={techName}
                className="flex items-center gap-1.5"
                style={{ '--i': i } as CSSProperties}
              >
                <Icon aria-hidden className="size-3.5" />
                {techName}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Tag>
  )
}
