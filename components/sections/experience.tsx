import { SectionHeading } from "@/components/sections/section-heading";
import { Badge } from "@/components/ui/badge";
import { experience } from "@/lib/data";

export function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-5xl scroll-mt-20 px-4 py-20 sm:px-6">
      <SectionHeading index="02" title="Experience" />
      <ol className="relative space-y-12 border-l border-border/80 pl-6 sm:pl-8">
        {experience.map((job) => (
          <li key={`${job.company}-${job.role}`} className="relative">
            <span
              aria-hidden
              className="absolute top-1.5 -left-[31px] size-2.5 rounded-full bg-emerald-400 ring-4 ring-emerald-400/15 sm:-left-[37px]"
            />
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <h3 className="text-lg font-semibold">
                {job.role}
                <span className="text-emerald-400"> @ {job.company}</span>
              </h3>
              <p className="shrink-0 font-mono text-sm text-muted-foreground">{job.period}</p>
            </div>
            <p className="mt-3 max-w-3xl text-sm text-muted-foreground">{job.intro}</p>
            {job.highlights.length > 0 && (
              <ul className="mt-4 max-w-3xl space-y-2.5">
                {job.highlights.map((highlight) => (
                  <li key={highlight} className="flex gap-2.5 text-sm text-muted-foreground">
                    <span aria-hidden className="mt-1 text-emerald-400">
                      ▹
                    </span>
                    {highlight}
                  </li>
                ))}
              </ul>
            )}
            <div className="mt-4 flex flex-wrap gap-2">
              {job.stack.map((tech) => (
                <Badge key={tech} variant="secondary" className="font-mono text-xs">
                  {tech}
                </Badge>
              ))}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
