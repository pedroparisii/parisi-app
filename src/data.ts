import type { IconType } from 'react-icons'
import { FaLinkedin, FaGithub, FaInstagram } from "react-icons/fa";
import { IoIosMail } from "react-icons/io";
import {
  SiCss,
  SiExpo,
  SiGooglesheets,
  SiHtml5,
  SiJavascript,
  SiPython,
  SiLua,
  SiReact,
  SiTailwindcss,
  SiTypescript,
  SiVite,
  SiNextdotjs,
  SiAstro,
} from 'react-icons/si'
import type { EmojiName } from './emojis'

export type Tech = { name: string; icon: IconType }
export type BadgeColor = 'blue' | 'yellow' | 'red' | 'green'

const tech = {
  react: { name: 'React', icon: SiReact },
  reactNative: { name: 'React Native', icon: SiReact },
  expo: { name: 'Expo', icon: SiExpo },
  typescript: { name: 'TypeScript', icon: SiTypescript },
  javascript: { name: 'JavaScript', icon: SiJavascript },
  html: { name: 'HTML', icon: SiHtml5 },
  css: { name: 'CSS', icon: SiCss },
  python: { name: 'Python', icon: SiPython },
  tailwind: { name: 'Tailwind', icon: SiTailwindcss },
  lua: { name: 'Lua', icon: SiLua },
  sheets: { name: 'Google Sheets', icon: SiGooglesheets },
  vite: { name: 'Vite', icon: SiVite },
  nextjs: { name: 'Next.js', icon: SiNextdotjs },
  astro: { name: 'Astro', icon: SiAstro },
} satisfies Record<string, Tech>

export const profile = {
  name: 'Pedro Parisi',
  // Recorte 320×320 de public/me.png (o original tem ~4 MB)
  avatar: '/pfp.png',
  handle: '@pedroparisi',
  bio: 'Estudante de Ciência da Computação na UFSCar Sorocaba. Gosto de construir coisas, aprender e compartilhar conhecimento.',
  location: 'Sorocaba, SP · Brasil',
  site: 'pedroparisi.dev',
}

export const links: { label: string; href: string; icon: IconType }[] = [
  { label: 'GitHub', href: 'https://github.com/pedroparisii', icon: FaGithub },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/pedroparisi', icon: FaLinkedin },
  { label: 'Instagram', href: 'https://instagram.com/pedroparisii', icon: FaInstagram },
  { label: 'Email', href: 'mailto:parisipedro5@gmail.com', icon: IoIosMail },
]

// Ícone do card: uma logo (arquivo em /public) ou um emoji — um dos dois.
type ProjectIcon = { logo: string; emoji?: never } | { emoji: EmojiName; logo?: never }

export type Project = ProjectIcon & {
  name: string
  kind: string
  description: string
  href?: string
  badge?: string
  badgeColor?: BadgeColor
  stack: Tech[]
}

export const projects: Project[] = [
  {
    name: 'Zelo',
    kind: 'Startup',
    description: 'Proteção contra golpes digitais: verifica mensagens, links e prints, com a Bia como assistente.',
    logo: 'zelo.svg',
    href: 'https://zelodigital.app',
    badge: 'Beta',
    stack: [tech.nextjs, tech.typescript, tech.tailwind],
  },
  {
    name: 'Bizu',
    kind: 'App mobile',
    description: 'Aplicativo de estudo para vestibulares, com questões, simulados e estatísticas.',
    logo: 'bizu.png',
    href: 'https://bizu.study',
    badge: 'MVP',
    stack: [tech.reactNative, tech.expo, tech.astro, tech.typescript],
  },
  {
    name: 'Trio',
    kind: 'Agência digital',
    description: 'Soluções digitais para negócios: IA integrada, sistemas, site e design',
    logo: '/trio.png',
    badge: 'Em breve',
    badgeColor: 'yellow',
    stack: [tech.nextjs, tech.typescript, tech.tailwind],
  },
  {
    name: 'Easy UFSCar',
    kind: 'Site',
    description: 'Plataforma alternativa para alunos da UFSCar, integrado a API do SIGA e AVA juntas.',
    logo: 'easyufscar.svg',
    href: 'https://easy-ufscar.vercel.app',
    stack: [tech.nextjs, tech.typescript, tech.tailwind],
  },
  {
    name: 'Hackintosh',
    kind: 'Open Core EFI',
    description: 'Configuração de EFI feita para Hackintosh próprio.',
    emoji: 'gear',
    href: 'https://github.com/pedroparisii/open-core-efi',
    stack: [tech.python],
  },
  {
    name: 'Tokysheets',
    kind: 'Automação',
    description: 'Atualização automática de catálogo para uma empresa de móveis.',
    emoji: 'couch-and-lamp',
    stack: [tech.sheets, tech.javascript],
  },
  {
    name: 'Smart Shelf',
    kind: 'Site',
    description: 'Biblioteca de livros, organize e busque seus livros.',
    href: 'https://github.com/pedroparisii/smart-shelf',
    logo: 'smart-shelf.png',
    stack: [tech.vite, tech.javascript, tech.tailwind],
  },
]

export const now: {
  title: string
  description: string
  emoji: EmojiName
  href?: string
}[] = [
  {
    title: 'Impact UFSCar',
    description: 'Trainee. Quant AI Finance e AI Safety.',
    emoji: 'chart-increasing',
    href: 'https://impactufscar.com/',
  },
  {
    title: 'UFSCar Labs',
    description: 'Time de 3 construindo uma startup dentro da universidade.',
    emoji: 'rocket',
    href: 'https://www.ufscarlabs.com.br/',
  },
]

export const education: {
  school: string
  course: string
  period: string
  logo: string
  href?: string
}[] = [
  {
    school: 'Universidade Federal de São Carlos',
    course: 'Ciência da Computação',
    period: 'jan. de 2026',
    logo: '/ufscar-logo2.png',
  },
]

export const stack: Tech[] = [
  tech.react,
  tech.typescript,
  tech.javascript,
  tech.html,
  tech.css,
  tech.tailwind,
  tech.lua,
]
