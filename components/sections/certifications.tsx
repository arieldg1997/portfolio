import { Award, GraduationCap, Languages } from "lucide-react";

import { SectionHeading } from "@/components/sections/section-heading";
import { Card, CardContent } from "@/components/ui/card";
import { certifications, education, languages } from "@/lib/data";

export function Certifications() {
  return (
    <section id="certifications" className="mx-auto max-w-5xl scroll-mt-20 px-4 py-20 sm:px-6">
      <SectionHeading index="04" title="Certifications & Education" />
      <div className="grid gap-4 sm:grid-cols-2">
        {certifications.map((cert) => (
          <Card key={cert.name} className="bg-card/60">
            <CardContent className="flex items-start gap-3">
              <Award className="mt-0.5 size-5 shrink-0 text-emerald-400" />
              <div>
                <p className="font-medium">{cert.name}</p>
                <p className="text-sm text-muted-foreground">{cert.issuer}</p>
              </div>
            </CardContent>
          </Card>
        ))}
        {education.map((item) => (
          <Card key={item.degree} className="bg-card/60">
            <CardContent className="flex items-start gap-3">
              <GraduationCap className="mt-0.5 size-5 shrink-0 text-emerald-400" />
              <div>
                <p className="font-medium">{item.degree}</p>
                <p className="text-sm text-muted-foreground">{item.school}</p>
              </div>
            </CardContent>
          </Card>
        ))}
        <Card className="bg-card/60">
          <CardContent className="flex items-start gap-3">
            <Languages className="mt-0.5 size-5 shrink-0 text-emerald-400" />
            <div>
              <p className="font-medium">Languages</p>
              <p className="text-sm text-muted-foreground">
                {languages.map((lang) => `${lang.name} (${lang.level})`).join(" · ")}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
