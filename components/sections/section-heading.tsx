export function SectionHeading({
  index,
  title,
}: {
  index: string;
  title: string;
}) {
  return (
    <h2 className="mb-10 flex items-baseline gap-3 text-2xl font-bold tracking-tight sm:text-3xl">
      <span className="font-mono text-base text-emerald-400 sm:text-lg">{index}.</span>
      {title}
      <span className="ml-2 hidden h-px flex-1 bg-border sm:block" />
    </h2>
  );
}
