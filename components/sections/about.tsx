import { SectionHeading } from "@/components/sections/section-heading";
import { profile } from "@/lib/data";

export function About() {
  return (
    <section id="about" className="mx-auto max-w-5xl scroll-mt-20 px-4 py-20 sm:px-6">
      <SectionHeading index="01" title="About" />
      <div className="max-w-3xl space-y-4 text-muted-foreground">
        <p>{profile.summary}</p>
        <p>{profile.summaryExtended}</p>
      </div>
    </section>
  );
}
