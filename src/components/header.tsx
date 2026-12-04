
'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

import {
  ActionIcon,
  Burger,
  Drawer,
  Stack,
  useComputedColorScheme,
  useMantineColorScheme,
} from '@mantine/core'

import {
  Download,
  Moon,
  Sun,
  ArrowUpRight,
  BriefcaseBusiness,
} from 'lucide-react'
import Brand from './brand'


const resume = '/abdallah_software_engineer_resume.pdf'

const navigationLinks = [
  { label: 'Home', href: '/' },
  { label: 'Projects', href: '/#projects' },
  { label: 'Contact', href: '/connect' },
]

export default function Header() {
  const pathname = usePathname()

  const [opened, setOpened] = useState(false)

  const { setColorScheme } = useMantineColorScheme()

  const computedColorScheme = useComputedColorScheme('dark', {
    getInitialValueInEffect: true,
  })

  const isDark = computedColorScheme === 'dark'

  // Keep Tailwind's dark class synchronized with Mantine.
  useEffect(() => {
    const root = document.documentElement

    root.classList.toggle('dark', isDark)
    root.classList.toggle('light', !isDark)
    root.setAttribute('data-theme', isDark ? 'dark' : 'light')
  }, [isDark])

  // Close the mobile drawer when navigating.
  useEffect(() => {
    setOpened(false)
  }, [pathname])

  const toggleTheme = () => {
    setColorScheme(isDark ? 'light' : 'dark')
  }

  const isActive = (href: string) => {
    if (href === '/#projects') return false
    return pathname === href
  }

  const navigationClass = (active: boolean) =>
    `relative rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-200 ${active
      ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-400'
      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
    }`

  const ThemeToggle = ({ mobile = false }: { mobile?: boolean }) => (
    <ActionIcon
      variant="subtle"
      color="gray"
      size={mobile ? 'lg' : 'xl'}
      radius="md"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className="transition-colors hover:bg-slate-100 dark:hover:bg-slate-800"
    >
      {isDark ? (
        <Sun size={19} className="text-amber-400" />
      ) : (
        <Moon size={19} className="text-indigo-600" />
      )}
    </ActionIcon>
  )

  const ResumeLink = ({ mobile = false }: { mobile?: boolean }) => (
    <a
      href={resume}
      download="abdallah_software_engineer_resume.pdf"
      className={
        mobile
          ? "flex w-full items-center justify-center gap-2 rounded-xl bg-teal-600 px-4 py-3 text-sm font-semibold text-white shadow-sm shadow-teal-600/20 transition-all hover:bg-teal-700 dark:bg-blue-600 dark:text-white dark:hover:bg-blue-500"
          : "inline-flex items-center gap-2 rounded-xl bg-teal-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm shadow-teal-600/20 transition-all hover:-translate-y-0.5 hover:bg-teal-700 hover:shadow-md dark:bg-blue-600 dark:text-white dark:hover:bg-blue-500"
      }
    >
      <Download size={16} />
      Download Resume
    </a>
  );

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-[100] h-16 border-b border-slate-200/80 bg-white/90 shadow-sm backdrop-blur-xl dark:border-slate-800/80 dark:bg-slate-950/90">
        <div className="mx-auto flex h-full w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

          {/* Brand */}
          <Link
            href="/"
            aria-label="Abdallah Shee homepage"
            className="flex min-w-0 items-center gap-2.5"
          >
            {/* <Image
              src="/images/projects/profile.jpg"
              alt="Abdallah Shee"
              radius="md"
              w={38}
              h={38}
              fit="cover"
            /> */}

            <div className="min-w-0">
              <Brand />
            </div>
          </Link>

          {/* Desktop navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-1 md:flex"
          >
            {navigationLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive(link.href) ? 'page' : undefined}
                className={navigationClass(isActive(link.href))}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop actions */}
          <div className="hidden items-center gap-3 md:flex">
            <ThemeToggle />
            <ResumeLink />
          </div>

          {/* Mobile actions */}
          <div className="flex items-center gap-2 md:hidden">
            <ThemeToggle mobile />

            <Burger
              opened={opened}
              onClick={() => setOpened((current) => !current)}
              size="sm"
              color={isDark ? '#a5b4fc' : '#4f46e5'}
              aria-label={opened ? 'Close navigation' : 'Open navigation'}
            />
          </div>
        </div>
      </header>

      {/* Mobile navigation drawer */}
      <Drawer
        opened={opened}
        onClose={() => setOpened(false)}
        position="right"
        size="min(88%, 360px)"
        padding="lg"
        title={
          <div className="flex items-center gap-3">
            {/* <Image
              src="/images/projects/profile.jpg"
              alt="Abdallah Shee"
              radius="md"
              w={36}
              h={36}
              fit="cover"
            /> */}

            <div>
              <Brand />
              {/* <p className="text-xs text-slate-500 dark:text-slate-400">
                Full-Stack Developer
              </p> */}
            </div>
          </div>
        }
        overlayProps={{ backgroundOpacity: 0.55, blur: 3 }}
        className="md:hidden"
      >
        <Stack gap="xl" className="pt-4">

          {/* Mobile navigation */}
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-slate-400">
              Navigation
            </p>

            <Stack gap={2}>
              {navigationLinks.map((link) => {
                const active = isActive(link.href)

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpened(false)}
                    aria-current={active ? 'page' : undefined}
                    className={`flex items-center justify-between rounded-lg px-4 py-3 text-sm font-medium transition-colors ${active
                        ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-400'
                        : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                      }`}
                  >
                    {link.label}
                    <ArrowUpRight size={15} className="opacity-50" />
                  </Link>
                )
              })}
            </Stack>
          </div>

          {/* Professional opportunity section */}
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center gap-2">
              <BriefcaseBusiness
                size={17}
                className="text-indigo-500"
              />

              <span className="text-sm font-semibold text-slate-900 dark:text-white">
                Professional Opportunities
              </span>
            </div>

            <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">
              Explore my professional background and experience.
            </p>

            <div className="mt-4">
              <ResumeLink mobile />
            </div>
          </div>

          {/* Mobile theme control */}
          <div className="flex items-center justify-between border-t border-slate-200 pt-4 dark:border-slate-800">
            <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
              Appearance
            </span>

            <button
              type="button"
              onClick={toggleTheme}
              className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              {isDark ? <Sun size={16} /> : <Moon size={16} />}
              {isDark ? 'Light mode' : 'Dark mode'}
            </button>
          </div>

        </Stack>
      </Drawer>
    </>
  )
}
