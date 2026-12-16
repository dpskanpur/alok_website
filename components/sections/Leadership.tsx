import { Users, ShieldCheck, Sparkles, GraduationCap } from "lucide-react";
import profileData from "@/data/profile.json";
import SectionHeading from "@/components/ui/SectionHeading";

const icons = [Users, ShieldCheck, Sparkles, GraduationCap];

export default function Leadership() {
  return (
    <section id="leadership" className="py-24 bg-zinc-50 dark:bg-zinc-900/40">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading eyebrow="How I lead" title="Leadership principles" className="mb-14" />
        <div className="grid sm:grid-cols-2 gap-6">
          {profileData.leadershipPrinciples.map((p, i) => {
            const Icon = icons[i % icons.length];
            return (
              <article
                key={p.number}
                className={`reveal d${(i % 4) + 1} card-h group bg-white dark:bg-zinc-900 rounded-2xl p-8 border border-zinc-100 dark:border-zinc-800 hover:border-accent`}
              >
                <div className="flex items-start justify-between mb-6">
                  <div className="w-12 h-12 flex items-center justify-center bg-orange-50 dark:bg-zinc-800 rounded-xl group-hover:bg-accent/10 transition-colors">
                    <Icon size={22} className="text-accent" aria-hidden="true" />
                  </div>
                  <span className="font-display font-bold text-zinc-200 dark:text-zinc-800 text-3xl" aria-hidden="true">
                    {p.number}
                  </span>
                </div>
                <h3 className="font-display font-bold text-xl text-zinc-900 dark:text-white mb-1">{p.title}</h3>
                <p className="text-xs font-medium text-accent-ink dark:text-accent mb-3">{p.subtitle}</p>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">{p.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
