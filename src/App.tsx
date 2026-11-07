import AppleEmoji from './components/AppleEmoji'
import EducationCard from './components/EducationCard'
import Profile from './components/Profile'
import ProjectCard from './components/ProjectCard'
import Section from './components/Section'
import { education, now, profile, projects, stack } from './data'

export default function App() {
  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-12 px-6 py-12 sm:py-16 lg:flex-row lg:gap-16 lg:py-20">
      <Profile />

      <main className="flex min-w-0 flex-1 flex-col gap-12">
        <Section title="Projetos" count={projects.length} index={1}>
          <div className="grid gap-4 sm:grid-cols-2">
            {projects.map((project) => (
              <ProjectCard key={project.name} project={project} />
            ))}
          </div>
        </Section>

        <Section title="Agora" index={2}>
          <div className="grid gap-4 sm:grid-cols-2">
            {now.map((item) => (
              <a
                key={item.title}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-3 rounded-2xl border border-line bg-surface px-5 py-4 transition duration-200 hover:-translate-y-0.5 hover:border-border hover:shadow-[0_10px_24px_-14px_rgb(0_0_0/0.35)]"
              >
                <AppleEmoji name={item.emoji} size={22} className="mt-0.5" />
                <div className="flex flex-col gap-1">
                  <h3 className="text-[15px] font-semibold">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-body">{item.description}</p>
                </div>
              </a>
            ))}
          </div>
        </Section>

        <Section title="Formação" index={3}>
          <div className="flex flex-col gap-4">
            {education.map((item) => (
              <EducationCard key={item.school} item={item} />
            ))}
          </div>
        </Section>

        <Section title="Stack" index={4}>
          <ul className="flex flex-wrap gap-2 select-none">
            {stack.map(({ name, icon: Icon }) => (
              <li
                key={name}
                className="flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-2 font-mono text-[13px] transition-colors hover:border-border"
              >
                <Icon aria-hidden className="size-3.5 text-subtle" />
                {name}
              </li>
            ))}
          </ul>
        </Section>

        <footer className="flex flex-wrap justify-between gap-2 border-t border-line pt-5 font-mono text-xs text-subtle">
          <span>
            © {new Date().getFullYear()} {profile.name}
          </span>
          <span>{profile.site}</span>
        </footer>
      </main>
    </div>
  )
}
