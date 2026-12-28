import { ExternalLink } from "lucide-react";
import { PageHeader } from "../components/PageHeader";
import { aboutText } from "../data/text";

export function AboutScreen({ onBack }) {
  return (
    <main className="page-shell overflow-y-auto items-center justify-between py-6 px-4">
      <div className="w-full max-w-xl flex-1 flex flex-col justify-between gap-6">
        <PageHeader
          onBack={onBack}
          backLabel={aboutText.backButton}
          badge={aboutText.badge}
          title={aboutText.title}
        />

        <section className="flex flex-col gap-4 p-6 sm:p-7 rounded-2xl bg-preto-900/90 border border-cinza-700/60">
          <p className="text-base sm:text-lg leading-relaxed text-cinza-100">
            {aboutText.description}
          </p>

          <p className="pt-3.5 border-t border-cinza-700/50 text-sm sm:text-base leading-relaxed text-cinza-100/80">
            {aboutText.studyNote}
          </p>

          <div className="flex flex-col gap-0.5 pt-3.5 border-t border-cinza-700/50">
            <span className="text-sm uppercase tracking-wider text-cinza-100/70">
              {aboutText.author.label}
            </span>
            <span className="font-display font-bold text-xl sm:text-2xl text-color-texto">
              {aboutText.author.name}
            </span>
          </div>
        </section>

        <section className="flex flex-col gap-3 p-6 sm:p-7 rounded-2xl bg-preto-900/90 border border-cinza-700/60">
          <h2 className="text-sm font-bold uppercase tracking-wider text-cinza-100/80">
            {aboutText.linksTitle}
          </h2>

          <div className="flex flex-col gap-2.5">
            {aboutText.links.map((link) => (
              <a
                key={link.id}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 px-4 py-3.5 rounded-xl bg-preto-800/80 border border-cinza-700/60 hover:border-azul-500/70 hover:bg-preto-800 transition-colors"
              >
                <div className="flex flex-col min-w-0">
                  <span className="text-base sm:text-lg font-bold text-color-texto">
                    {link.label}
                  </span>
                  {link.handle && (
                    <span className="text-sm text-cinza-100/75 truncate">
                      {link.handle}
                    </span>
                  )}
                </div>

                <ExternalLink
                  className="w-5 h-5 shrink-0 text-cinza-100/70 group-hover:text-color-texto transition-colors"
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
