
import type { Project } from "@/server/project.functions";
import {
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Github,
  Layers3,
  Users,
  UserRound,
  BriefcaseBusiness,
  Code2,
} from "lucide-react";
import {
  Badge,
  Button,
  Card,
  Divider,
  Image,
} from "@mantine/core";

interface ProjectCardProps {
  project: Project;
}

export const ProjectCard = ({ project }: ProjectCardProps) => {
  const technologies = project.technologies ?? [];

  return (
    <Card
      shadow="sm"
      padding={0}
      radius="lg"
      withBorder
      className="group w-full overflow-hidden border-slate-200 bg-white transition-all duration-300 hover:shadow-xl dark:border-slate-700 dark:bg-slate-800/60"
    >
      <div className="grid lg:grid-cols-[0.85fr_1.4fr]">

        {/* PROJECT IMAGE */}
        <div className="relative min-h-60 overflow-hidden bg-slate-100 dark:bg-slate-900 lg:min-h-full">
          {project.imageUrl ? (
            <Image
              src={project.imageUrl}
              alt={`${project.title} project preview`}
              fit="contain"
              className="h-full w-full transition-transform duration-500 group-hover:scale-[1.02]"
            />
          ) : (
            <div className="flex min-h-60 items-center justify-center">
              <Layers3 size={48} className="text-slate-400" />
            </div>
          )}

          <div className="absolute left-4 top-4">
            <Badge
              color="dark"
              variant="filled"
              radius="sm"
              size="lg"
            >
              {project.isContributor
                ? "Collaborative Project"
                : "Independent Project"}
            </Badge>
          </div>
        </div>

        {/* PROJECT DETAILS */}
        <div className="flex min-w-0 flex-col gap-5 p-5 sm:p-7">

          {/* TITLE */}
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-teal-600 dark:text-teal-400">
                Business Solution
              </span>
            </div>

            <h3 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl dark:text-white">
              {project.title}
            </h3>

            <p className="text-sm leading-7 text-slate-600 dark:text-slate-400">
              {project.description}
            </p>
          </div>

          {/* BUSINESS VALUE */}
          {/* <div className="space-y-3">
            <div className="flex items-center gap-2">
              <BriefcaseBusiness
                size={16}
                className="text-teal-600 dark:text-teal-400"
              />

              <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                Business Value
              </h4>
            </div>

            <p className="text-sm leading-7 text-slate-600 dark:text-slate-400">
              {project.description}
            </p>
          </div> */}

          {/* CONTRIBUTION */}
          {/* <div className="flex items-start gap-3 rounded-lg bg-slate-50 p-4 dark:bg-slate-900/60">
            {project.isContributor ? (
              <Users size={17} className="mt-0.5 shrink-0 text-indigo-600 dark:text-indigo-400" />
            ) : (
              <UserRound size={17} className="mt-0.5 shrink-0 text-indigo-600 dark:text-indigo-400" />
            )}

            <div className="space-y-1">
              <h4 className="text-sm font-semibold text-slate-900 dark:text-white">
                {project.isContributor
                  ? "My Contribution"
                  : "Independent Development"}
              </h4>

              <p className="text-xs leading-6 text-slate-600 dark:text-slate-400">
                {project.isContributor
                  ? "Contributed to the development of this solution as part of a collaborative development effort."
                  : "Independently developed this solution, taking responsibility for its implementation and delivery."}
              </p>
            </div>
          </div> */}


          {/* PRIMARY TECHNOLOGIES */}
          {technologies.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Code2
                    size={15}
                    className="text-teal-600 dark:text-teal-400"
                  />

                  <p className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                    Core Technologies
                  </p>
                </div>

                <span className="text-[10px] font-medium uppercase tracking-wider text-slate-400 dark:text-slate-500">
                  Primary Stack
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {technologies.map((tech, index) => (
                  <Badge
                    key={`${tech}-${index}`}
                    radius="md"
                    variant="light"
                    color="teal"
                    size="md"
                    className="border border-teal-500/10 font-semibold"
                  >
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>
          )}


          <Divider className="mt-auto" />

          {/* PROJECT LINKS */}
          <div className="flex flex-wrap items-center gap-3">
            {project.liveUrl && (
              <Button
                component="a"
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                color="teal"
                radius="md"
                size="sm"
                rightSection={<ExternalLink size={15} />}
              >
                View Live Project
              </Button>
            )}

            {project.githubUrl && (
              <Button
                component="a"
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                color="gray"
                variant="outline"
                radius="md"
                size="sm"
                leftSection={<Github size={15} />}
              >
                Source Code
              </Button>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
};
