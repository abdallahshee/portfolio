
import {
  Anchor,
  Button,
  Card,
  Divider,
  ThemeIcon,
} from "@mantine/core";

import {
  ArrowUpRight,
  BriefcaseBusiness,
  Github,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  UserRound,
} from "lucide-react";

const CONTACT_OPTIONS = [
  {
    title: "Email",
    description: "For job opportunities and professional enquiries.",
    value: "abdallahshee664@email.com",
    href: "mailto:abdallahshee664@email.com",
    icon: Mail,
    color: "indigo",
    action: "Send an email",
  },
  {
    title: "Phone",
    description: "For direct conversations and enquiries.",
    value: "+254 796 515 302",
    href: "tel:+254796515302",
    icon: Phone,
    color: "teal",
    action: "Call me",
  },
  {
    title: "WhatsApp",
    description: "For quick messages and informal conversations.",
    value: "+254 796 515 302",
    href: "https://wa.me/254796515302",
    icon: MessageCircle,
    color: "green",
    action: "Message me",
  },
];

const PROFESSIONAL_PROFILES = [
  {
    title: "LinkedIn",
    description:
      "Connect with me professionally, explore my background and follow my software development journey.",
    href: "https://www.linkedin.com/in/abdallahshee",
    icon: Linkedin,
    action: "Connect on LinkedIn",
    color: "blue",
  },
  {
    title: "GitHub",
    description:
      "Explore my repositories, review my code and see how I approach building software solutions.",
    href: "https://github.com/abdallahshee",
    icon: Github,
    action: "Explore my GitHub",
    color: "dark",
  },
];

export default function ContactPage() {
  return (
    <main className="w-full space-y-12 py-6 sm:space-y-16 sm:py-10">

      {/* HERO */}
      <section className="relative overflow-hidden rounded-2xl border border-slate-200 bg-linear-to-br from-slate-50 via-indigo-50 to-teal-50 px-5 py-12 sm:px-10 sm:py-16 dark:border-slate-700 dark:from-slate-900 dark:via-slate-900 dark:to-slate-800">

        <div className="relative mx-auto max-w-4xl space-y-6 text-center">

          <div className="inline-flex items-center gap-2 rounded-full border border-green-200 bg-green-50 px-3 py-1.5 text-xs font-semibold text-green-800 dark:border-green-900 dark:bg-green-950/40 dark:text-green-400">
            <span className="h-2 w-2 rounded-full bg-green-500" />
            Open to Software Development Opportunities
          </div>

          <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl dark:text-white">
            Let's Talk About What We Can{" "}
            <span className="bg-linear-to-r from-teal-500 via-indigo-500 to-blue-500 bg-clip-text text-transparent">
              Build Together.
            </span>
          </h1>

          <p className="mx-auto max-w-3xl text-base leading-8 text-slate-600 sm:text-lg dark:text-slate-400">
            Whether you're looking for a developer to join your team,
            need software to improve business operations, or have an
            idea worth building, I'd be glad to hear from you.
            Let's discuss the challenge and explore how I can contribute.
          </p>

          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Button
              component="a"
              href="mailto:abdallahshee664@email.com"
              color="orange"
              size="md"
              radius="md"
              leftSection={<Mail size={17} />}
              rightSection={<ArrowUpRight size={16} />}
            >
              Start a Conversation
            </Button>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 pt-3 text-sm text-slate-600 dark:text-slate-400">
            <span className="flex items-center gap-2">
              <MapPin size={16} className="text-teal-600" />
              Nairobi, Kenya
            </span>

            <span className="flex items-center gap-2">
              <BriefcaseBusiness size={16} className="text-teal-600" />
              Full-Stack Software Developer
            </span>
          </div>
        </div>
      </section>

      {/* CONTACT OPTIONS */}
      <section className="space-y-6">

        <div className="space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-teal-600 dark:text-teal-400">
            Get in touch
          </span>

          <h2 className="title2">
            Choose How to Reach Me
          </h2>

          <p className="max-w-2xl text-sm leading-7 text-slate-600 sm:text-base dark:text-slate-400">
            I'm happy to discuss employment opportunities, software
            projects, collaborations and other professional enquiries.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {CONTACT_OPTIONS.map((contact) => (
            <Card
              key={contact.title}
              withBorder
              radius="lg"
              padding="lg"
              className="flex h-full flex-col border-slate-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-slate-700 dark:bg-slate-800/60"
            >
              <div className="flex flex-1 flex-col gap-4">

                <ThemeIcon
                  size={48}
                  radius="md"
                  variant="light"
                  color={contact.color}
                >
                  <contact.icon size={22} />
                </ThemeIcon>

                <div className="space-y-2">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    {contact.title}
                  </h3>

                  <p className="text-sm leading-6 text-slate-600 dark:text-slate-400">
                    {contact.description}
                  </p>
                </div>

                <p className="break-all text-sm font-semibold text-slate-800 dark:text-slate-200">
                  {contact.value}
                </p>
              </div>

              <Divider my="md" />

              <Anchor
                href={contact.href}
                target={
                  contact.href.startsWith("https://")
                    ? "_blank"
                    : undefined
                }
                rel={
                  contact.href.startsWith("https://")
                    ? "noopener noreferrer"
                    : undefined
                }
                underline="never"
              >
                <Button
                  fullWidth
                  radius="md"
                  variant="light"
                  color={contact.color}
                  rightSection={<ArrowUpRight size={16} />}
                >
                  {contact.action}
                </Button>
              </Anchor>
            </Card>
          ))}
        </div>
      </section>

      {/* AVAILABILITY */}
      <section>
        <Card
          withBorder
          radius="lg"
          padding="lg"
          className="border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-800/40"
        >
          <div className="grid gap-6 md:grid-cols-[auto_1fr] md:items-start">

            <ThemeIcon
              size={52}
              radius="md"
              variant="light"
              color="teal"
            >
              <BriefcaseBusiness size={25} />
            </ThemeIcon>

            <div className="space-y-4">
              <div className="space-y-2">
                <h2 className="title3">
                  Let's Discuss an Opportunity
                </h2>

                <p className="text-sm leading-7 text-slate-600 sm:text-base dark:text-slate-400">
                  I'm interested in opportunities where I can contribute
                  to building useful software, solving technical and
                  operational challenges, and working with teams that
                  value thoughtful engineering.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">

                <div className="flex items-start gap-3">
                  <UserRound
                    size={18}
                    className="mt-0.5 shrink-0 text-teal-600"
                  />

                  <div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                      Full-time Opportunities
                    </p>
                    <p className="text-xs leading-6 text-slate-500 dark:text-slate-400">
                      Interested in joining a development team.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <BriefcaseBusiness
                    size={18}
                    className="mt-0.5 shrink-0 text-teal-600"
                  />

                  <div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                      Software Projects
                    </p>
                    <p className="text-xs leading-6 text-slate-500 dark:text-slate-400">
                      Open to suitable development collaborations.
                    </p>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </Card>
      </section>

      {/* PROFESSIONAL PROFILES */}
      <section className="space-y-6">

        <div className="space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
            Professional presence
          </span>

          <h2 className="title2">
            Explore My Work & Background
          </h2>

          <p className="max-w-2xl text-sm leading-7 text-slate-600 sm:text-base dark:text-slate-400">
            Learn more about my professional experience, development
            projects and the work I share with the software development
            community.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {PROFESSIONAL_PROFILES.map((profile) => (
            <Card
              key={profile.title}
              withBorder
              radius="lg"
              padding="lg"
              className="flex h-full flex-col border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-800/60"
            >
              <div className="flex flex-1 flex-col gap-4">

                <ThemeIcon
                  size={50}
                  radius="md"
                  variant="light"
                  color={profile.color}
                >
                  <profile.icon size={25} />
                </ThemeIcon>

                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                    {profile.title}
                  </h3>

                  <p className="text-sm leading-7 text-slate-600 dark:text-slate-400">
                    {profile.description}
                  </p>
                </div>
              </div>

              <Divider my="md" />

              <Button
                component="a"
                href={profile.href}
                target="_blank"
                rel="noopener noreferrer"
                variant="outline"
                color={profile.color}
                radius="md"
                fullWidth
                rightSection={<ArrowUpRight size={16} />}
              >
                {profile.action}
              </Button>
            </Card>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <section>
        <Card
          withBorder
          radius="xl"
          padding="xl"
          className="overflow-hidden border-slate-200 bg-linear-to-br from-indigo-50 via-white to-teal-50 dark:border-slate-700 dark:from-slate-900 dark:via-slate-900 dark:to-slate-800"
        >
          <div className="mx-auto max-w-3xl space-y-5 py-4 text-center">

            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              Every Good Solution Starts With a Conversation.
            </h2>

            <p className="text-sm leading-7 text-slate-600 sm:text-base dark:text-slate-400">
              Have a role, a project or a business challenge you'd
              like to discuss? Reach out and let's explore how
              we can work together.
            </p>

            <div className="flex flex-col justify-center gap-3 sm:flex-row">
              <Button
                component="a"
                href="mailto:abdallahshee664@email.com"
                color="orange"
                size="md"
                radius="md"
                leftSection={<Mail size={17} />}
              >
                Send an Email
              </Button>

              <Button
                component="a"
                href="https://wa.me/254796515302"
                target="_blank"
                rel="noopener noreferrer"
                color="green"
                variant="outline"
                size="md"
                radius="md"
                leftSection={<MessageCircle size={17} />}
              >
                Chat on WhatsApp
              </Button>
            </div>
          </div>
        </Card>
      </section>

    </main>
  );
}
