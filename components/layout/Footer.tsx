import profileData from "@/data/profile.json";
import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-zinc-100 dark:border-zinc-900">
      <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-zinc-500 dark:text-zinc-400">
        <p>
          © {new Date().getFullYear()} {profileData.name}
        </p>
        <ul className="flex items-center gap-6" role="list">
          <li><a href={site.linkedin.url} target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">LinkedIn</a></li>
          <li><a href={profileData.resumeUrl} target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">Resume</a></li>
          <li><a href="#hero" className="hover:text-accent transition-colors">Back to top ↑</a></li>
        </ul>
      </div>
    </footer>
  );
}
