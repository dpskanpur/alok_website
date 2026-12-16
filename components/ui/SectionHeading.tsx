export default function SectionHeading({
  eyebrow,
  title,
  className = "",
}: {
  eyebrow: string;
  title: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <p className="reveal text-xs font-medium text-accent-ink dark:text-accent tracking-widest uppercase mb-3">{eyebrow}</p>
      <h2 className="reveal d1 font-display font-bold text-4xl md:text-5xl text-zinc-900 dark:text-white leading-tight">
        {title}
      </h2>
    </div>
  );
}
