import { FileDown, Mail, MapPin } from "lucide-react";

import { LinkedinIcon } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { profile } from "@/lib/data";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,oklch(1_0_0/0.07)_1px,transparent_0)] bg-[size:28px_28px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,black,transparent)]"
      />
      <div className="relative mx-auto flex max-w-5xl flex-col items-start gap-6 px-4 pt-36 pb-24 sm:px-6 sm:pt-44 sm:pb-32">
        <p className="flex items-center gap-2 font-mono text-sm text-muted-foreground">
          <MapPin className="size-4 text-emerald-400" />
          {profile.location}
        </p>
        <h1 className="text-4xl font-bold tracking-tight text-balance sm:text-6xl">
          {profile.name}
        </h1>
        <p className="font-mono text-base text-emerald-400 sm:text-lg">
          {profile.roles.join(" · ")}
        </p>
        <p className="max-w-2xl text-lg text-muted-foreground text-pretty">
          {profile.tagline}. I design and modernize scalable, governed data
          platforms across AWS and Databricks for regulated enterprise
          environments.
        </p>
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <Button
            nativeButton={false}
            render={<a href={profile.linkedin} target="_blank" rel="noopener noreferrer" />}
          >
            <LinkedinIcon data-icon="inline-start" />
            LinkedIn
          </Button>
          <Button
            variant="outline"
            nativeButton={false}
            render={<a href={`mailto:${profile.email}`} />}
          >
            <Mail data-icon="inline-start" />
            {profile.email}
          </Button>
          <Button
            variant="ghost"
            nativeButton={false}
            render={<a href={profile.resumeUrl} download />}
          >
            <FileDown data-icon="inline-start" />
            Download Resume
          </Button>
        </div>
      </div>
    </section>
  );
}
