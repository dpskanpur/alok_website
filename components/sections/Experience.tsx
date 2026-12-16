import { FileText } from "lucide-react";
import experience from "@/data/experience.json";
import profileData from "@/data/profile.json";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Experience() {
  return (
    <section id="experience" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-14">
          <SectionHeading eyebrow="Career" title="Experience" />
          <a
            href={profileData.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="reveal inline-flex items-center gap-2 text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:text-accent transition-colors"
          >
            <FileText size={15} aria-hidden="true" /> Full resume →
          </a>
        </div>

        <ol className="relative border-l border-zinc-200 dark:border-zinc-800 ml-2 space-y-12">
          {experience.map((job, i) => (
            <li key={`${job.period}-${job.role}`} className="reveal pl-8 relative">
              <span
                className={`absolute -left-[7px] top-1.5 w-3.5 h-3.5 rounded-full border-2 border-white dark:border-zinc-950 ${
                  i === 0 ? "bg-accent" : "bg-zinc-300 dark:bg-zinc-700"
                }`}
                aria-hidden="true"
              />
              <div className="grid md:grid-cols-[180px_1fr] gap-2 md:gap-8">
                <p className="text-sm text-zinc-500 dark:text-zinc-400 font-medium">{job.period}</p>
                <div>
                  <h3 className="font-display font-bold text-xl text-zinc-900 dark:text-white">{job.role}</h3>
                  <p className="text-sm text-accent-ink dark:text-accent mb-4">
                    {job.company} · {job.location}
                  </p>
                  <ul className="space-y-2 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed" role="list">
                    {job.highlights.map((h) => (
                      <li key={h} className="flex gap-3">
                        <span className="mt-2 w-1 h-1 rounded-full bg-zinc-400 shrink-0" aria-hidden="true" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
