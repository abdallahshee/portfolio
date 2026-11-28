
import {
  ActionIcon,
  Anchor,
  Divider,
  Group,
  SimpleGrid,
  Stack,
} from '@mantine/core'

import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  MessageCircle,
} from 'lucide-react'

import Link from 'next/link'
import Brand from './brand'


const navigationLinks = [
  { label: 'Home', href: '/' },
  { label: 'Projects', href: '/#projects' },
  { label: 'Contact', href: '/connect' },
]

const socialLinks = [
  {
    label: 'GitHub',
    href: 'https://github.com/abdallahshee',
    icon: Github,
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/abdallahshee',
    icon: Linkedin,
  },
]

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14">

        <SimpleGrid
          cols={{ base: 1, sm: 2, lg: 4 }}
          spacing={{ base: 'xl', lg: '2xl' }}
        >
          {/* Professional identity */}
          <Stack gap="md">
            <Link href="/" aria-label="Go to homepage" className="w-fit">
              <Brand />
            </Link>

            <p className="max-w-xs text-sm leading-7 text-slate-600 dark:text-slate-400">
              Building practical software solutions that streamline
              business operations, simplify workflows, and improve
              digital experiences.
            </p>

            <Group gap="xs">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <ActionIcon
                  key={label}
                  component="a"
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit my ${label} profile`}
                  title={label}
                  variant="light"
                  color="gray"
                  radius="md"
                  size="lg"
                  className="transition-colors hover:text-indigo-500"
                >
                  <Icon size={17} />
                </ActionIcon>
              ))}
            </Group>
          </Stack>

{/* Navigation */}
<Stack gap="md">
  <h3 className="text-xs font-semibold uppercase tracking-widest text-slate-900 dark:text-slate-200">
    Explore
  </h3>

  <Stack gap="sm">
    {navigationLinks.map((link) => (
      <Link
        key={link.href}
        href={link.href}
        className="w-fit text-sm text-slate-600 transition-colors hover:text-indigo-500 dark:text-slate-400 dark:hover:text-indigo-400"
      >
        {link.label}
      </Link>
    ))}
  </Stack>
</Stack>

          {/* Contact information */}
          <Stack gap="md">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-slate-900 dark:text-slate-200">
              Get in Touch
            </h3>

            <Stack gap="sm">
              <Group gap="sm" wrap="nowrap" align="flex-start">
                <Mail
                  size={16}
                  className="mt-0.5 shrink-0 text-indigo-500"
                />
                <Link
                  href="mailto:abdallahshee664@email.com"
                  // underline="never"
                  className="break-all text-sm text-slate-600 hover:text-indigo-500 dark:text-slate-400"
                >
                  abdallahshee664@email.com
                </Link>
              </Group>

              <Group gap="sm" wrap="nowrap" align="center">
                <Phone
                  size={16}
                  className="shrink-0 text-indigo-500"
                />
                <Link
                  href="tel:+254796515302"
                  // underline="never"
                  className="text-sm text-slate-600 hover:text-indigo-500 dark:text-slate-400"
                >
                  +254 796 515 302
                </Link>
              </Group>

              <Group gap="sm" wrap="nowrap" align="center">
                <MapPin
                  size={16}
                  className="shrink-0 text-indigo-500"
                />
                <span className="text-sm text-slate-600 dark:text-slate-400">
                  Nairobi, Kenya
                </span>
              </Group>

              <Link
                href="https://wa.me/254796515302"
                target="_blank"
                rel="noopener noreferrer"
                // underline="never"
                className="mt-1 flex w-fit items-center gap-2 text-sm font-medium text-indigo-600 transition-colors hover:text-indigo-500 dark:text-indigo-400"
              >
                <MessageCircle size={15} />
                Chat on WhatsApp
                <ArrowUpRight size={14} />
              </Link>
            </Stack>
          </Stack>

          {/* Availability */}
          <Stack gap="md">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-slate-900 dark:text-slate-200">
              Opportunities
            </h3>

            <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
              <Group gap="xs" align="center">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
                  Open to opportunities
                </span>
              </Group>

              <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-400">
                Interested in full-time software development roles
                and opportunities to build useful software products.
              </p>

              <Link
                // component={Link}
                href="/connect"
                // underline="never"
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 transition-colors hover:text-indigo-500 dark:text-indigo-400"
              >
                Let's Connect
                <ArrowUpRight size={15} />
              </Link>
            </div>
          </Stack>
        </SimpleGrid>

        <Divider
          my="xl"
          color="var(--mantine-color-default-border)"
        />

        {/* Footer bottom */}
        <div className="flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
          <p className="text-xs leading-6 text-slate-500 dark:text-slate-400">
            © {new Date().getFullYear()} Abdallah Shee.
            All rights reserved.
          </p>

          <p className="text-xs text-slate-500 dark:text-slate-400">
            Designed and developed with purpose.
          </p>
        </div>
      </div>
    </footer>
  )
}
