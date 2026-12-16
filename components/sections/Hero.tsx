import Image from "next/image";
import { ArrowDown, MapPin } from "lucide-react";
import profileData from "@/data/profile.json";

export default function Hero() {
  const [first, ...rest] = profileData.name.split(" ");

  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-16 overflow-hidden">
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
      <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-zinc-200/50 dark:bg-zinc-800/30 rounded-full blur-3xl pointer-events-none" aria-hidden="true" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-24 w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="reveal text-sm font-medium text-accent-ink dark:text-accent tracking-widest uppercase mb-4">
              {profileData.status.availability}
            </p>
            <h1 className="reveal d1 font-display font-bold text-5xl md:text-6xl lg:text-7xl leading-[1.05] tracking-tight text-zinc-900 dark:text-white mb-6">
              Hi, I&apos;m <span className="text-accent">{first}</span>
              <span className="sr-only"> {rest.join(" ")}</span>
            </h1>
            <p className="reveal d2 text-lg md:text-xl text-zinc-600 dark:text-zinc-400 font-light leading-relaxed max-w-lg mb-4">
              <strong className="font-medium text-zinc-800 dark:text-zinc-200">{profileData.title}</strong> at{" "}
              {profileData.company}. I lead the teams that design, migrate, secure and run enterprise platforms on Google Cloud.
            </p>
            <p className="reveal d2 flex items-center gap-1.5 text-sm text-zinc-500 dark:text-zinc-400 mb-10">
              <MapPin size={14} aria-hidden="true" /> {profileData.location}
            </p>
            <div className="reveal d3 flex flex-wrap gap-4">
              <a
                href="#work"
                className="shimmer inline-flex items-center gap-2 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 font-medium px-7 py-3.5 rounded-full hover:bg-zinc-700 dark:hover:bg-zinc-200 transition-colors text-sm"
              >
                View my work <ArrowDown size={15} aria-hidden="true" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 border border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 font-medium px-7 py-3.5 rounded-full hover:border-accent hover:text-accent transition-colors text-sm"
              >
                Get in touch
              </a>
            </div>

            <dl className="reveal d4 grid grid-cols-2 sm:grid-cols-4 gap-6 mt-14">
              {profileData.metrics.map((m) => (
                <div key={m.label}>
                  <dt className="sr-only">{m.label}</dt>
                  <dd className="font-display font-bold text-3xl text-zinc-900 dark:text-white">{m.value}</dd>
                  <dd className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 leading-snug">{m.label}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="reveal d2 relative max-w-[360px] mx-auto md:mr-0 w-full">
            <div className="relative aspect-[4/5] w-full rounded-3xl overflow-hidden bg-zinc-200 dark:bg-zinc-800">
              <Image
                src={profileData.avatar}
                alt={`Portrait of ${profileData.name}`}
                fill
                priority
                unoptimized
                sizes="360px"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-4 left-4 md:left-0 inline-flex items-center gap-2 bg-accent text-white text-sm font-medium px-5 py-2.5 rounded-full shadow-lg">
              <span className="w-2 h-2 rounded-full bg-white animate-pulse" aria-hidden="true" />
              Open to opportunities
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
