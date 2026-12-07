import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DetailLayout, { DetailArticle, DetailH2, DetailImage, DetailMeta, DetailNav, DetailP } from "@/components/detail/DetailLayout";
import { AUTHOR, formatDate, getAllPosts, isEnglishOnly } from "@/lib/blog";
import { serverI18n } from "@/lib/i18n/server";
import type { Lang } from "@/lib/i18n";

// Single blog post (shared DetailLayout). Rendered by /blog/[slug] (English)
// and /ar/blog/[slug] (Arabic): text goes through t(), translated on the server.

export default async function BlogArticle({ slug, lang = "en" }: { slug: string; lang?: Lang }) {
  const { t, loc } = serverI18n(lang);
  const all = await getAllPosts(lang);
  const post = all.find((p) => p.slug === slug);
  if (!post) notFound();

  // Newest first: "previous" = older, "next" = newer (wrapping).
  const i = all.findIndex((p) => p.slug === post.slug);
  const n = all.length;
  const prev = all[(i + 1) % n];
  const next = all[(i - 1 + n) % n];
  // Arabic blog: English-only (WordPress) posts link to their English page.
  const href = (p: typeof post) => (isEnglishOnly(p, lang) ? `/blog/${p.slug}` : loc(`/blog/${p.slug}`));

  return (
    <>
      <Navbar />
      <main>
        <DetailLayout eyebrow={t(post.category)} title={t(post.title)}>
          <DetailMeta
            items={[
              { label: t("Written by"), value: t(AUTHOR.name) },
              { label: t("Category"), value: t(post.category) },
              { label: t("Published"), value: formatDate(post.date, lang) },
              { label: t("Reading time"), value: t(post.readTime) },
            ]}
          />
          <DetailImage src={post.image} alt="" />

          <DetailArticle>
            {post.source === "wordpress" ? (
              // Sanitised in lib/wordpress.ts (cleanContent)
              <div className="pd-wp" dangerouslySetInnerHTML={{ __html: post.html }} />
            ) : (
              post.body.map((b, k) =>
                b.type === "h3" ? <DetailH2 key={k}>{t(b.text)}</DetailH2> : <DetailP key={k}>{t(b.text)}</DetailP>
              )
            )}
          </DetailArticle>

          <DetailNav
            lang={lang}
            prev={{ href: href(prev), title: t(prev.title), image: prev.image }}
            next={{ href: href(next), title: t(next.title), image: next.image }}
          />
        </DetailLayout>
      </main>
      <Footer />
    </>
  );
}
