
"use client";

// import BrandHome from "@/components/brand-home";
import { Button, Paper, ThemeIcon } from "@mantine/core";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  FileCheck2,
  Mail,
  MonitorSmartphone,
  ShoppingCart,
  Workflow,
} from "lucide-react";
import type { ReactNode } from "react";
import BrandHome from "./brand-home";

const BUSINESS_PROBLEMS = [
  {
    icon: Workflow,
    title: "Manual & Repetitive Processes",
    description:
      "Businesses lose valuable time handling tasks manually. I build solutions that automate workflows, reduce repetitive work and make everyday operations more efficient.",
  },
  {
    icon: Building2,
    title: "Disconnected Operations",
    description:
      "When departments, records and business processes operate independently, coordination becomes difficult. I develop centralized systems that bring essential operations together.",
  },
  {
    icon: BarChart3,
    title: "Limited Operational Visibility",
    description:
      "Without reliable records and timely reports, management decisions become harder. I build reporting systems that provide clearer visibility into business activities and performance.",
  },
  {
    icon: ShoppingCart,
    title: "Inefficient Customer Experiences",
    description:
      "Complicated purchasing processes and fragmented customer experiences can affect sales. I develop digital platforms that simplify product discovery, ordering and payments.",
  },
  {
    icon: ClipboardCheck,
    title: "Poor Record Management",
    description:
      "Scattered information makes tracking activities and maintaining accountability difficult. I create structured systems for managing records, monitoring activities and accessing information.",
  },
  {
    icon: FileCheck2,
    title: "Complex Business Workflows",
    description:
      "Business requirements, integrations and compliance processes can introduce unnecessary complexity. I develop software that connects systems and simplifies these workflows.",
  },
];

const APPROACH = [
  {
    number: "01",
    title: "Understand the Problem",
    description:
      "I start by understanding the business, its existing processes, operational challenges and what needs to improve.",
  },
  {
    number: "02",
    title: "Design the Solution",
    description:
      "I translate business requirements into practical software solutions, prioritizing usability, reliability and the actual needs of users.",
  },
  {
    number: "03",
    title: "Build & Integrate",
    description:
      "I develop the solution, connect relevant services and integrate it into the workflows where it creates value.",
  },
  {
    number: "04",
    title: "Deliver & Improve",
    description:
      "I test, deploy and refine the solution to ensure it works reliably and continues to address the business problem.",
  },
];

export default function HomeContent({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <main className="w-full space-y-20 pb-8 sm:space-y-24">

      {/* HERO */}
      <section className="pt-6">
        <div className="grid items-center gap-12 lg:grid-cols-[1.5fr_1fr]">

          <div className="space-y-7">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-green-200 bg-green-50 px-3 py-1.5 text-xs font-semibold text-green-800 dark:border-green-900 dark:bg-green-950/40 dark:text-green-400">
                <span className="h-2 w-2 rounded-full bg-green-500" />
                Full-Stack Software Developer · Nairobi, Kenya
              </div>

              <h1 className="max-w-3xl text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white">
                Turning Business Challenges Into{" "}
                <span className="bg-linear-to-r from-teal-500 via-indigo-500 to-blue-500 bg-clip-text text-transparent">
                  Practical Software Solutions.
                </span>
              </h1>

              <p className="max-w-2xl text-base leading-8 text-slate-600 sm:text-lg dark:text-slate-400">
                I build software that helps businesses streamline operations,
                reduce manual work, improve accountability and deliver better
                customer experiences. My focus is understanding real business
                challenges and turning them into reliable digital solutions
                that make everyday work easier and more effective.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Link href="/#projects" className="w-full sm:w-auto">
                <Button
                  color="orange"
                  size="md"
                  radius="md"
                  fullWidth
                  rightSection={<ArrowRight size={17} />}
                >
                  Explore My Work
                </Button>
              </Link>

              <Link href="/connect" className="w-full sm:w-auto">
                <Button
                  color="gray"
                  variant="outline"
                  size="md"
                  radius="md"
                  fullWidth
                  leftSection={<Mail size={17} />}
                >
                  Let's Connect
                </Button>
              </Link>
            </div>

            <div className="flex flex-wrap gap-x-6 gap-y-3 border-t border-slate-200 pt-5 text-sm text-slate-600 dark:border-slate-700 dark:text-slate-400">
              <span className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-green-600" />
                Business-focused development
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-green-600" />
                Practical problem solving
              </span>
            </div>
          </div>

          {/* PROFILE */}
          <div className="flex justify-center lg:justify-end">
            <div className="w-full max-w-sm">
              <div className="relative mx-auto aspect-square max-w-[320px]">
                <div className="absolute inset-0 rounded-[2rem] bg-linear-to-br from-teal-400 via-indigo-500 to-blue-500 opacity-20 blur-2xl" />

                <div className="relative h-full overflow-hidden rounded-[2rem] border border-slate-200 shadow-2xl dark:border-slate-700">
                  <img
                    src="/images/projects/profile.jpg"
                    alt="Abdallah Shee - Full-Stack Software Developer"
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="absolute -bottom-5 left-1/2 w-[90%] -translate-x-1/2">
                  <div className="rounded-xl bg-green-800 px-3 py-3 shadow-xl">
                    <BrandHome />
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* BUSINESS PROBLEMS */}
      <section className="space-y-8">
        <div className="mx-auto max-w-3xl space-y-3 text-center">
          <span className="text-sm font-bold uppercase tracking-widest text-teal-600 dark:text-teal-400">
            Understanding the challenges
          </span>

          <h2 className="title2">
            Business Problems I Help Solve
          </h2>

          <p className="text-base leading-8 text-slate-600 dark:text-slate-400">
            Good software starts with understanding what is not working.
            I focus on identifying operational challenges and developing
            solutions that address the underlying problems.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {BUSINESS_PROBLEMS.map((problem) => (
            <Paper
              key={problem.title}
              withBorder
              radius="lg"
              p="lg"
              className="h-full border-slate-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-slate-700 dark:bg-slate-800/60"
            >
              <div className="space-y-4">
                <ThemeIcon
                  size={48}
                  radius="md"
                  variant="light"
                  color="teal"
                >
                  <problem.icon size={23} />
                </ThemeIcon>

                <div className="space-y-2">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    {problem.title}
                  </h3>

                  <p className="text-sm leading-7 text-slate-600 dark:text-slate-400">
                    {problem.description}
                  </p>
                </div>
              </div>
            </Paper>
          ))}
        </div>
      </section>

      {/* SOLUTIONS */}
      <section className="space-y-8">
        <div className="mx-auto max-w-3xl space-y-3 text-center">
          <span className="text-sm font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
            From challenges to solutions
          </span>

          <h2 className="title2">
            How I Create Business Value
          </h2>

          <p className="text-base leading-8 text-slate-600 dark:text-slate-400">
            I develop practical digital solutions that help organizations
            improve the way they work, serve customers and manage their
            resources.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              icon: Workflow,
              title: "Workflow Automation",
              description:
                "Replace repetitive manual tasks with structured digital workflows that improve efficiency and consistency.",
            },
            {
              icon: MonitorSmartphone,
              title: "Centralized Management",
              description:
                "Bring business records, activities and operational processes into one accessible management platform.",
            },
            {
              icon: BarChart3,
              title: "Reporting & Insights",
              description:
                "Make operational information easier to track, review and use when making business decisions.",
            },
            {
              icon: ShoppingCart,
              title: "Digital Commerce",
              description:
                "Create online shopping experiences that simplify product discovery, ordering and payment.",
            },
            {
              icon: FileCheck2,
              title: "Business Integrations",
              description:
                "Connect existing services and business systems to simplify information exchange and processes.",
            },
            {
              icon: ClipboardCheck,
              title: "Accountability Systems",
              description:
                "Improve record keeping, activity monitoring and resource tracking through structured applications.",
            },
          ].map((solution) => (
            <div
              key={solution.title}
              className="flex gap-4 rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-700 dark:bg-slate-800/40"
            >
              <ThemeIcon
                variant="light"
                color="indigo"
                size={42}
                radius="md"
                className="shrink-0"
              >
                <solution.icon size={20} />
              </ThemeIcon>

              <div className="space-y-1.5">
                <h3 className="font-bold text-slate-900 dark:text-white">
                  {solution.title}
                </h3>

                <p className="text-sm leading-6 text-slate-600 dark:text-slate-400">
                  {solution.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section
        id="projects"
        className="w-full scroll-mt-20 space-y-4"
      >
        <div className="mx-auto max-w-3xl space-y-3 text-center">
          <span className="text-sm font-bold uppercase tracking-widest text-teal-600 dark:text-teal-400">
            Practical experience
          </span>

          <h2 className="title2">
            Solutions Built Around Real-World Problems
          </h2>

          <p className="text-base leading-8 text-slate-600 dark:text-slate-400">
            Explore projects where I have applied software development
            to address business needs, simplify operations and improve
            digital experiences.
          </p>
        </div>

        {children}
      </section>

      {/* APPROACH */}
      <section className="space-y-8">
        <div className="mx-auto max-w-3xl space-y-3 text-center">
          <span className="text-sm font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
            My approach
          </span>

          <h2 className="title2">
            Understanding the Problem Before Building the Solution
          </h2>

          <p className="text-base leading-8 text-slate-600 dark:text-slate-400">
            Effective software development is not just about writing
            code. It is about understanding people, processes and
            business objectives, then delivering a solution that
            addresses them.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {APPROACH.map((step) => (
            <Paper
              key={step.number}
              withBorder
              radius="lg"
              p="lg"
              className="border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-800/60"
            >
              <div className="space-y-4">
                <span className="text-3xl font-extrabold text-teal-600/40 dark:text-teal-400/40">
                  {step.number}
                </span>

                <div className="space-y-2">
                  <h3 className="font-bold text-slate-900 dark:text-white">
                    {step.title}
                  </h3>

                  <p className="text-sm leading-7 text-slate-600 dark:text-slate-400">
                    {step.description}
                  </p>
                </div>
              </div>
            </Paper>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <section id="contact" className="scroll-mt-20">
        <Paper
          radius="2xl"
          withBorder
          className="relative overflow-hidden border-slate-200 bg-linear-to-br from-slate-50 via-indigo-50 to-teal-50 px-5 py-12 sm:px-10 sm:py-16 dark:border-slate-700 dark:from-slate-900 dark:via-slate-900 dark:to-slate-800"
        >
          <div className="relative mx-auto max-w-3xl space-y-5 text-center">
            <span className="text-sm font-bold uppercase tracking-widest text-teal-700 dark:text-teal-400">
              Let's work together
            </span>

            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              Have a Business Challenge That Software Could Solve?
            </h2>

            <p className="text-base leading-8 text-slate-600 sm:text-lg dark:text-slate-400">
              Whether you are looking to improve existing operations,
              automate business processes or build a new digital product,
              I would be glad to discuss how I can contribute.
            </p>

            <div className="flex flex-col justify-center gap-3 pt-3 sm:flex-row">
              <Link href="/connect" className="w-full sm:w-auto">
                <Button
                  color="orange"
                  size="md"
                  radius="md"
                  fullWidth
                  rightSection={<ArrowRight size={17} />}
                >
                  Start a Conversation
                </Button>
              </Link>

              <Link href="/#projects" className="w-full sm:w-auto">
                <Button
                  variant="outline"
                  color="indigo"
                  size="md"
                  radius="md"
                  fullWidth
                >
                  Explore My Projects
                </Button>
              </Link>
            </div>
          </div>
        </Paper>
      </section>

    </main>
  );
}
