import { Mail } from "lucide-react";

import { LinkedinIcon } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { profile } from "@/lib/data";

export function Footer() {
  return (
    <footer id="contact" className="scroll-mt-20 border-t border-border/60 bg-card/40">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-6 px-4 py-20 text-center sm:px-6">
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Get in touch</h2>
        <p className="max-w-xl text-muted-foreground">
          Open to data architecture and platform engineering opportunities as a
          remote contractor. Let&apos;s talk about governed, scalable, AI-ready
          data platforms.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button
            nativeButton={false}
            render={<a href={`mailto:${profile.email}`} />}
          >
            <Mail data-icon="inline-start" />
            {profile.email}
          </Button>
          <Button
            variant="outline"
            nativeButton={false}
            render={<a href={profile.linkedin} target="_blank" rel="noopener noreferrer" />}
          >
            <LinkedinIcon data-icon="inline-start" />
            LinkedIn
          </Button>
        </div>
        <p className="mt-6 font-mono text-xs text-muted-foreground">
          © {new Date().getFullYear()} {profile.name} · Built with Next.js, Tailwind CSS & shadcn/ui
        </p>
      </div>
    </footer>
  );
}
