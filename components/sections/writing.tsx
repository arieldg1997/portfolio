import { ArrowUpRight, BookOpen, MapPin, Mic } from "lucide-react";

import { SectionHeading } from "@/components/sections/section-heading";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { articles, talks } from "@/lib/data";

function ExternalCard({
  item,
  icon,
}: {
  item: {
    title: string;
    description: string;
    url: string;
    meta: string;
    location?: string;
  };
  icon: React.ReactNode;
}) {
  return (
    <a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group block h-full"
    >
      <Card className="h-full bg-card/60 transition-colors group-hover:border-emerald-400/40">
        <CardContent className="flex h-full flex-col gap-2">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-2">
              {icon}
              {item.location && (
                <Badge variant="secondary" className="font-mono text-xs">
                  <MapPin className="size-3 text-emerald-400" />
                  {item.location}
                </Badge>
              )}
            </div>
            <ArrowUpRight className="size-4 text-muted-foreground transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-emerald-400" />
          </div>
          <p className="font-medium text-balance group-hover:text-emerald-400 transition-colors">
            {item.title}
          </p>
          <p className="text-sm text-muted-foreground">{item.description}</p>
          <p className="mt-auto pt-2 font-mono text-xs text-muted-foreground">{item.meta}</p>
        </CardContent>
      </Card>
    </a>
  );
}

export function Writing() {
  return (
    <section id="writing" className="mx-auto max-w-5xl scroll-mt-20 px-4 py-20 sm:px-6">
      <SectionHeading index="05" title="Writing & Speaking" />
      <div className="grid gap-8 lg:grid-cols-2">
        <div>
          <h3 className="mb-4 font-mono text-sm font-semibold tracking-wide text-muted-foreground uppercase">
            Featured writing
          </h3>
          <div className="grid gap-4">
            {articles.map((article) => (
              <ExternalCard
                key={article.title}
                item={article}
                icon={<BookOpen className="size-5 text-emerald-400" />}
              />
            ))}
          </div>
        </div>
        <div>
          <h3 className="mb-4 font-mono text-sm font-semibold tracking-wide text-muted-foreground uppercase">
            Talks & community
          </h3>
          <div className="grid gap-4">
            {talks.map((talk) => (
              <ExternalCard
                key={talk.title}
                item={talk}
                icon={<Mic className="size-5 text-emerald-400" />}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
