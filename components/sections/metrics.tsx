import { metrics } from "@/lib/data";

export function Metrics() {
  return (
    <section className="border-y border-border/60 bg-card/40">
      <div className="mx-auto grid max-w-5xl grid-cols-2 gap-y-8 px-4 py-12 sm:px-6 md:grid-cols-4">
        {metrics.map((metric, i) => (
          <div
            key={metric.label}
            className={`flex flex-col items-center gap-1.5 px-4 text-center ${
              i > 0 ? "md:border-l md:border-border/60" : ""
            }`}
          >
            <span className="font-mono text-3xl font-bold text-emerald-400 sm:text-4xl">
              {metric.value}
            </span>
            <span className="text-sm font-medium">{metric.label}</span>
            <span className="font-mono text-xs text-muted-foreground">{metric.detail}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
