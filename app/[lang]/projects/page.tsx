import { ProjectGallery } from "@/components/projects/ProjectGallery";
import { ButtonLink, Container } from "@/components/ui";
import { pages } from "@/content/pages";
import { PROJECTS, SECTORS } from "@/content/projects";
import { href, isLang, type Lang } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props) {
  const { lang } = await params;
  const l = (isLang(lang) ? lang : "en") as Lang;
  return pageMeta(l, "/projects", pages[l].projects.metaTitle, pages[l].projects.metaDescription);
}

export default async function Page({ params }: Props) {
  const lang = (await params).lang as Lang;
  const t = pages[lang].projects;
  return (
    <Container className="py-14 lg:py-20">
      <h1 className="text-display font-extrabold text-white">{t.title}</h1>
      <p className="mt-5 max-w-[60ch] text-lg text-silver">{t.lead}</p>
      <nav aria-label={t.title} className="mt-8">
        <ul className="flex flex-wrap gap-2">
          {SECTORS.map((s) => (
            <li key={s}>
              <a href={`#${s}`} className="inline-flex min-h-11 items-center rounded-full border border-white/20 px-4 text-[0.92rem] text-silver hover:border-white hover:text-white">
                {t.sectors[s]}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {SECTORS.map((s) => {
        const list = PROJECTS.filter((p) => p.sector === s);
        return (
          <section key={s} id={s} aria-labelledby={`${s}-title`} className="mt-16 scroll-mt-28">
            <div className="flex items-baseline justify-between gap-4 border-b border-white/15 pb-3">
              <h2 id={`${s}-title`} className="text-2xl font-bold text-white">{t.sectors[s]}</h2>
              <p className="text-[0.92rem] text-steel">{t.count(list.length)}</p>
            </div>
            <ul className="mt-8 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {list.map((p) => (
                <li key={p.slug}>
                  <article aria-labelledby={`${p.slug}-name`}>
                    <ProjectGallery
                      photos={p.photos.map((ph) => ({ src: ph.src, w: ph.w, h: ph.h, alt: ph.alt[lang] }))}
                      labels={p.photos.map((_, n) => t.showPhoto(n + 1, p.photos.length))}
                    />
                    <h3 id={`${p.slug}-name`} className="mt-4 text-lg font-bold text-white">{p.name}</h3>
                    {p.place && <p className="text-silver">{p.place}</p>}
                    <p className="text-[0.92rem] text-steel">{p.kind[lang]}</p>
                  </article>
                </li>
              ))}
            </ul>
          </section>
        );
      })}

      <div className="mt-16 flex flex-col gap-5 border-t border-white/15 pt-8 md:flex-row md:items-center md:justify-between">
        <p className="max-w-[60ch] text-silver">{t.note}</p>
        <ButtonLink href={href(lang, "/contact")}>{t.ask}</ButtonLink>
      </div>
    </Container>
  );
}
