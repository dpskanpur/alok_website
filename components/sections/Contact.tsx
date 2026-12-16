import { ArrowUpRight, Calendar, FileText, Mail, Phone } from "lucide-react";
import profileData from "@/data/profile.json";
import { LinkedinIcon } from "@/components/ui/icons";
import CopyEmailButton from "@/components/ui/CopyEmailButton";
import { site } from "@/lib/site";

export default function Contact() {
  const channels = [
    { label: "LinkedIn", value: site.linkedin.handle, href: site.linkedin.url, Icon: LinkedinIcon, external: true },
    { label: "Resume", value: "View on FlowCV", href: profileData.resumeUrl, Icon: FileText, external: true },
    { label: "Phone", value: site.phone.display, href: site.phone.href, Icon: Phone, external: false },
  ];

  return (
    <section id="contact" className="py-24 bg-zinc-50 dark:bg-zinc-900/40">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          <div>
            <p className="reveal text-xs font-medium text-accent-ink dark:text-accent tracking-widest uppercase mb-3">Get in touch</p>
            <h2 className="reveal d1 font-display font-bold text-4xl md:text-5xl text-zinc-900 dark:text-white leading-tight mb-6">
              Let&apos;s work
              <br />
              together
            </h2>
            <p className="reveal d2 text-zinc-600 dark:text-zinc-400 leading-relaxed mb-10 max-w-md">
              I&apos;m open to Senior Engineering Manager and Director of Platform Engineering roles, and happy to talk about
              Google Cloud migration, platform security or building SRE teams. I usually reply within 24 hours.
            </p>
            <a
              href={profileData.calendarUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="reveal d3 shimmer inline-flex items-center gap-2 bg-accent hover:bg-accent-dark text-white font-medium px-7 py-3.5 rounded-full transition-colors text-sm"
            >
              <Calendar size={15} aria-hidden="true" /> Book a 15-min call
            </a>
          </div>

          <ul className="space-y-4" role="list">
            <li className="reveal d1 flex items-center justify-between gap-4 bg-white dark:bg-zinc-900 rounded-2xl p-5 border border-zinc-100 dark:border-zinc-800">
              <a href={`mailto:${site.email}`} className="flex items-center gap-4 min-w-0 group">
                <span className="w-11 h-11 shrink-0 flex items-center justify-center bg-orange-50 dark:bg-zinc-800 rounded-xl">
                  <Mail size={18} className="text-accent" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs text-zinc-500 dark:text-zinc-400">Email</span>
                  <span className="block font-medium text-zinc-900 dark:text-white truncate group-hover:text-accent transition-colors">
                    {site.email}
                  </span>
                </span>
              </a>
              <CopyEmailButton email={site.email} />
            </li>
            {channels.map(({ label, value, href, Icon, external }, i) => (
              <li key={label} className={`reveal d${i + 2}`}>
                <a
                  href={href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="card-h group flex items-center justify-between gap-4 bg-white dark:bg-zinc-900 rounded-2xl p-5 border border-zinc-100 dark:border-zinc-800 hover:border-accent"
                >
                  <span className="flex items-center gap-4">
                    <span className="w-11 h-11 flex items-center justify-center bg-orange-50 dark:bg-zinc-800 rounded-xl">
                      <Icon size={18} className="text-accent" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-xs text-zinc-500 dark:text-zinc-400">{label}</span>
                      <span className="block font-medium text-zinc-900 dark:text-white">{value}</span>
                    </span>
                  </span>
                  <ArrowUpRight size={16} className="text-zinc-400 group-hover:text-accent transition-colors" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
