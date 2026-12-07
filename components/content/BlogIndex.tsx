import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContentShell from "@/components/content/ContentShell";
import ContactBanner from "@/components/contact-v2/ContactBanner";
import "@/components/content/btn.css"; // was loaded via BtnContent; kept so the CSS order is unchanged
import BlogList from "@/components/content/BlogList";
import { Avatar, type PostSummary } from "@/components/content/PostCard";
import { AUTHOR, formatDate, getAllPosts, isEnglishOnly, type BlogPost } from "@/lib/blog";
import { serverI18n } from "@/lib/i18n/server";
import type { Lang } from "@/lib/i18n";
import { PillInner, pillClass } from "@/components/PillButton";
import "@/app/(en)/blog/blog.css";
import "@/components/content/home-v2-theme.css";

// Blog index: the content-pages blog design (featured post, category filters,
// paginated grid) with the Penaxis insights from lib/data.ts. Rendered by
// /blog (English) and /ar/blog (Arabic): the featured post is translated on
// the server; the grid (BlogList, a client component) translates its own text.

export default async function BlogIndex({ lang = "en" }: { lang?: Lang }) {
  const { t, loc } = serverI18n(lang);

  // English text (the client translates it); only the date is formatted here.
  // English WordPress posts with no Arabic version link, on the Arabic blog,
  // to the English article and carry an "In English" chip.
  const englishOnly = (p: BlogPost) => isEnglishOnly(p, lang);
  const summary = (p: BlogPost): PostSummary => ({
    slug: p.slug,
    title: p.title,
    excerpt: p.excerpt,
    category: p.category,
    date: formatDate(p.date, lang),
    readTime: p.readTime,
    image: p.image,
    ...(englishOnly(p) ? { href: `/blog/${p.slug}`, englishOnly: true } : {}),
  });

  const all = await getAllPosts(lang);
  const rest = all.slice(1).map(summary);
  const used = Array.from(new Set(rest.map((p) => p.category)));
  const f = summary(all[0]);

  return (
    <>
      <Navbar />
      <main>
        <ContactBanner
          image="/images/hero/blog-banner.webp"
          shade={0.15}
          label="From the blog"
          title="Penaxis Insights"
          intro="Notes from the projects we build, the teams we work with, and what we're learning about shipping software and AI products well."
        />
        <ContentShell className="fwb--after-banner">
          <div className="bl">

            <section className="section">
              <div className="container">
                <article className="featured">
                  <div className="featured-media">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={f.image} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
                    <span className="featured-badge">{t("Featured article")}</span>
                  </div>
                  <div className="featured-body">
                    <span className="eyebrow">{t(f.category)}{f.englishOnly ? ` · ${t("In English")}` : ""}</span>
                    <h2>{t(f.title)}</h2>
                    <p>{t(f.excerpt)}</p>
                    <div className="featured-foot">
                      <div className="author">
                        <Avatar large />
                        <div>
                          <div className="author-name">{t(AUTHOR.name)}</div>
                          <div className="author-date">{f.date}</div>
                        </div>
                      </div>
                      <Link className={pillClass("dark")} href={f.href ?? loc(`/blog/${f.slug}`)}>
                        <PillInner label="Read Blog" />
                      </Link>
                    </div>
                  </div>
                </article>
              </div>
            </section>

            <section className="section section-tight-top">
              <div className="container">
                <BlogList posts={rest} categories={used} author={AUTHOR.name} />
              </div>
            </section>
          </div>
        </ContentShell>
      </main>
      <Footer />
    </>
  );
}
