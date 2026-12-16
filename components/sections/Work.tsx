import projects from "@/data/projects.json";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Work() {
  const featured = projects.filter((p) => p.featured);

  return (
    <section id="work" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-14">
          <SectionHeading eyebrow="Impact" title="Selected initiatives" />
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {featured.map((p, i) => (
            <article
              key={p.id}
              className={`card-h reveal d${(i % 4) + 1} group rounded-2xl overflow-hidden bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 hover:border-accent flex flex-col`}
            >
              {/* Metric banner stands in for a project image */}
              <div className="relative px-7 pt-8 pb-6 bg-gradient-to-br from-orange-50 to-zinc-50 dark:from-zinc-800 dark:to-zinc-900 overflow-hidden">
                <div className="absolute -right-10 -top-10 w-40 h-40 bg-accent/15 rounded-full blur-2xl" aria-hidden="true" />
                <p className="relative text-xs text-zinc-500 dark:text-zinc-400 mb-1">{p.year}</p>
                <p className="relative font-display font-bold text-3xl text-zinc-900 dark:text-white">{p.metricsBadge}</p>
              </div>
              <div className="p-7 flex-1 flex flex-col">
                <div className="flex flex-wrap gap-2 mb-4">
                  {p.stack.slice(0, 4).map((s, j) => (
                    <span
                      key={s}
                      className={
                        j === 0
                          ? "text-xs bg-orange-50 dark:bg-zinc-800 text-accent-ink dark:text-accent border border-orange-200 dark:border-zinc-700 px-3 py-1 rounded-full"
                          : "text-xs bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 px-3 py-1 rounded-full"
                      }
                    >
                      {s}
                    </span>
                  ))}
                </div>
                <h3 className="font-display font-bold text-2xl text-zinc-900 dark:text-white mb-3 leading-snug">{p.title}</h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mb-5">{p.tagline}</p>

                <details className="mt-auto group/d">
                  <summary className="cursor-pointer list-none text-sm font-medium text-zinc-900 dark:text-white hover:text-accent transition-colors">
                    <span className="group-open/d:hidden">Read the details →</span>
                    <span className="hidden group-open/d:inline">Hide details ↑</span>
                  </summary>
                  <dl className="mt-4 space-y-3 text-sm">
                    <div>
                      <dt className="text-xs uppercase tracking-widest text-zinc-500 mb-1">Challenge</dt>
                      <dd className="text-zinc-600 dark:text-zinc-400 leading-relaxed">{p.challenge}</dd>
                    </div>
                    <div>
                      <dt className="text-xs uppercase tracking-widest text-zinc-500 mb-1">Approach</dt>
                      <dd className="text-zinc-600 dark:text-zinc-400 leading-relaxed">{p.architecture}</dd>
                    </div>
                    <div>
                      <dt className="text-xs uppercase tracking-widest text-zinc-500 mb-1">Outcome</dt>
                      <dd className="text-zinc-600 dark:text-zinc-400 leading-relaxed">{p.businessImpact}</dd>
                    </div>
                  </dl>
                </details>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
