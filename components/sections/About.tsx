import Image from "next/image";
import { BadgeCheck } from "lucide-react";
import profileData from "@/data/profile.json";
import stack from "@/data/stack.json";

/** Portrait, bio, competencies, certifications and education. */
export default function About() {
  const skills = stack.categories.flatMap((c) => c.items.map((i) => i.name));

  return (
    <section id="about" className="py-24 bg-zinc-50 dark:bg-zinc-900/40">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="reveal order-2 md:order-1">
            <div className="relative w-full aspect-[4/5] max-w-[320px] mx-auto rounded-3xl overflow-hidden bg-zinc-200 dark:bg-zinc-800">
              <Image
                src={profileData.avatar}
                alt=""
                fill
                unoptimized
                sizes="320px"
                className="object-cover grayscale hover:grayscale-0 transition duration-500"
              />
            </div>
          </div>

          <div className="order-1 md:order-2">
            <p className="reveal text-xs font-medium text-accent-ink dark:text-accent tracking-widest uppercase mb-3">About me</p>
            <h2 className="reveal d1 font-display font-bold text-4xl md:text-5xl text-zinc-900 dark:text-white leading-tight mb-6">
              A bit about
              <br />
              who I am
            </h2>
            <p className="reveal d2 text-zinc-600 dark:text-zinc-400 leading-relaxed mb-4">{profileData.bio.intro}</p>
            <blockquote className="reveal d3 text-zinc-600 dark:text-zinc-400 leading-relaxed mb-8 border-l-2 border-accent pl-4 italic">
              {profileData.bio.quote}
            </blockquote>

            <div className="reveal d4">
              <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-widest mb-3">Core competencies</p>
              <ul className="flex flex-wrap gap-2" role="list">
                {skills.map((s) => (
                  <li
                    key={s}
                    className="text-xs bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 px-3 py-1.5 rounded-full hover:border-accent transition-colors"
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-20">
          <p className="reveal text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-widest mb-5">
            Certifications
          </p>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4" role="list">
            {profileData.certifications.map((c, i) => (
              <li key={c.code} className={`reveal d${(i % 4) + 1}`}>
                <a
                  href={c.verificationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card-h h-full flex flex-col gap-3 bg-white dark:bg-zinc-900 rounded-2xl p-5 border border-zinc-100 dark:border-zinc-800 hover:border-accent"
                >
                  <BadgeCheck size={20} className="text-accent" aria-hidden="true" />
                  <span className="font-display font-bold text-sm text-zinc-900 dark:text-white leading-snug">{c.title}</span>
                  <span className="text-xs text-zinc-500 dark:text-zinc-400 mt-auto">{c.issuer}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-16">
          <p className="reveal text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-widest mb-5">Education</p>
          <ul className="grid sm:grid-cols-2 gap-4" role="list">
            {profileData.education.map((e, i) => (
              <li
                key={e.degree}
                className={`reveal d${i + 1} bg-white dark:bg-zinc-900 rounded-2xl p-5 border border-zinc-100 dark:border-zinc-800`}
              >
                <p className="font-display font-bold text-zinc-900 dark:text-white">{e.degree}</p>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">
                  {e.school} · {e.years}
                </p>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-2">{e.note}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
