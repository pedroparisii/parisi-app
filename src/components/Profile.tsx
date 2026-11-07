import { FiArrowUpRight, FiMapPin } from 'react-icons/fi'
import { links, profile } from '../data'
import SpotifyCard from './SpotifyCard'

export default function Profile() {
  return (
    <aside className="rise flex flex-col gap-5 lg:sticky lg:top-20 lg:w-64 lg:shrink-0 lg:self-start">
      <img
        src={profile.avatar}
        alt={`Foto de ${profile.name}`}
        width={500}
        height={500}
        className="size-35 md:size-30 rounded-full bg-muted ring-2 ring-line ring-offset-4 hover:ring-offset-6 ring-offset-bg transition-all"
      />

      <div className="flex flex-col gap-1">
        <h1 className="text-3xl md:text-2xl font-semibold tracking-tight">{profile.name}</h1>
        <span className="font-mono text-[17px] md:text-[14px] text-subtle">{profile.handle}</span>
      </div>

      <p className="text-[15px] leading-relaxed text-body">{profile.bio}</p>

      <div className="flex items-center gap-2 text-[13px] text-body">
        <FiMapPin aria-hidden className="size-4" />
        {profile.location}
      </div>

      <nav className="flex flex-col border-t border-line pt-3">
        {links.map(({ label, href, icon: Icon }) => {
          const external = href.startsWith('http')
          return (
            <a
              key={label}
              href={href}
              {...(external && { target: '_blank', rel: 'noreferrer' })}
              className="group flex min-h-11 items-center gap-3 text-[15px]"
            >
              <Icon aria-hidden className="size-[18px]" />
              <span className="flex-1">
                <span className="bg-linear-to-r from-ink to-ink bg-size-[0_1px] bg-bottom-left bg-no-repeat transition-[background-size] duration-200 group-hover:bg-[length:100%_1px]">
                  {label}
                </span>
              </span>
              <FiArrowUpRight
                aria-hidden
                className="size-3.5 text-subtle transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink"
              />
            </a>
          )
        })}
      </nav>

      <SpotifyCard />
    </aside>
  )
}
