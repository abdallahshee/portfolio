
'use client'

import { Button, Paper, ThemeIcon } from '@mantine/core'
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Home,
  RefreshCw,
} from 'lucide-react'
import { useRouter } from 'next/navigation'

interface ErrorPageProps {
  error?: Error
  reset?: () => void
}

export function ErrorPage({ error, reset }: ErrorPageProps) {
  const router = useRouter()

  return (
    <main className="flex min-h-[75vh] items-center justify-center px-4 py-12 sm:px-6">
      <div className="w-full max-w-2xl">
        <Paper
          radius="2xl"
          withBorder
          className="relative overflow-hidden border-slate-200/80 bg-white p-6 shadow-sm sm:p-10 dark:border-slate-700/70 dark:bg-slate-900"
        >
          {/* Decorative background */}
          <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-teal-500/5 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-slate-500/5 blur-3xl" />

          <div className="relative flex flex-col items-center text-center">
            {/* Error icon */}
            <div className="relative">
              <div className="absolute inset-0 scale-150 rounded-full bg-red-500/5 blur-xl" />
              <ThemeIcon
                size={88}
                radius="2xl"
                variant="light"
                color="red"
                className="relative border border-red-500/10"
              >
                <AlertTriangle size={40} strokeWidth={1.6} />
              </ThemeIcon>
            </div>

            {/* Status */}
            <div className="mt-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-red-500/15 bg-red-500/5 px-3 py-1 text-xs font-semibold tracking-wide text-red-600 dark:text-red-400">
                <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
                APPLICATION ERROR
              </span>
            </div>

            {/* Heading */}
            <h1 className="mt-5 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              Something went wrong
            </h1>

            <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-slate-600 sm:text-base dark:text-slate-400">
              We encountered an unexpected problem while loading this page.
              You can try again or return to a previous page.
            </p>

            {/* Error details */}
            {error?.message && (
              <details className="mt-7 w-full rounded-xl border border-slate-200 bg-slate-50 text-left dark:border-slate-700 dark:bg-slate-800/60">
                <summary className="cursor-pointer px-4 py-3 text-sm font-medium text-slate-700 transition hover:text-teal-700 dark:text-slate-300 dark:hover:text-teal-400">
                  View technical details
                </summary>

                <div className="border-t border-slate-200 px-4 py-3 dark:border-slate-700">
                  <p className="break-words font-mono text-xs leading-6 text-slate-600 dark:text-slate-400">
                    {error.message}
                  </p>
                </div>
              </details>
            )}

            {/* Actions */}
            <div className="mt-8 grid w-full grid-cols-1 gap-3 sm:grid-cols-2">
              {reset && (
                <Button
                  fullWidth
                  size="md"
                  radius="md"
                  color="teal"
                  leftSection={<RefreshCw size={17} />}
                  onClick={reset}
                >
                  Try Again
                </Button>
              )}

              <Button
                fullWidth
                size="md"
                radius="md"
                color="teal"
                variant={reset ? 'light' : 'filled'}
                leftSection={<ArrowLeft size={17} />}
                onClick={() => router.back()}
              >
                Go Back
              </Button>

              <Button
                fullWidth
                size="md"
                radius="md"
                color="gray"
                variant="subtle"
                leftSection={<Home size={17} />}
                rightSection={<ArrowRight size={15} />}
                onClick={() => router.push('/')}
                className={reset ? 'sm:col-span-2' : ''}
              >
                Return to Homepage
              </Button>
            </div>

            {/* Footer note */}
            <p className="mt-8 text-xs text-slate-400 dark:text-slate-500">
              If the problem persists, please try again later.
            </p>
          </div>
        </Paper>
      </div>
    </main>
  )
}
