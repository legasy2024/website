//Functions
import TranslationsProvider from "@/TranslationsProvider";
import initTranslations from "@/i18n";
import dynamic from "next/dynamic";
import { getBlogPostBySlug, getAllBlogPostsWithContent } from "@/lib/blogContentLoader";
import { blogPostsRegistry, getPostBySlug } from "@/content/blog/posts-registry";
import { notFound } from "next/navigation";
import { buildBlogPostSchema } from "@/lib/blogSchema";
import { getThumbSrc } from "@/lib/blogImages";

//Components
import BlogArticle from "@/components/blog/BlogArticle/BlogArticle";

const DoYouWantToBe = dynamic(() =>
  import("@/components/home/DoYouWantToBe/DoYouWantToBe")
);
const DoYouWantToWork = dynamic(() =>
  import("@/components/common/DoYouWantToWork/DoYouWantToWork")
);
const BookConsult = dynamic(() =>
  import("@/components/common/BookConsult/BookConsult")
);

// Solo slugs de posts publicados (en cualquier idioma). Descarta basura de bots
// ("null", "favicon.ico", "...&gsessionid=...") sin consultar el loader ni loguear errores.
const isValidSlug = (slug) =>
  blogPostsRegistry.some((post) => post.published && Object.values(post.slugs).includes(slug));

//Diferent namespaces
const i18nNameSpaces = ["home", "navbar", "experience", "help", "projects"];

/**
 * Genera todas las rutas estáticas posibles para los posts del blog
 */
export async function generateStaticParams() {
  const locales = ['es', 'en'];
  const params = [];

  // Obtener todos los posts publicados
  const publishedPosts = blogPostsRegistry.filter(post => post.published);

  for (const locale of locales) {
    for (const post of publishedPosts) {
      const slug = post.slugs[locale];
      if (slug) {
        params.push({
          locale,
          slug
        });
      }
    }
  }

  return params;
}

/**
 * Genera los metadatos para cada post
 */
export async function generateMetadata({ params: { locale, slug } }) {
  if (!isValidSlug(slug)) {
    return { title: 'Blog Post', robots: { index: false } };
  }
  try {
    const post = await getBlogPostBySlug(slug, locale);
    
    if (!post || !post.seo) {
      return {
        title: 'Blog Post',
        description: 'Blog post'
      };
    }

    const { seo } = post;
    const otherLocale = locale === 'es' ? 'en' : 'es';
    const postMetadata = getPostBySlug(slug, locale);
    const otherSlug = postMetadata ? postMetadata.slugs[otherLocale] : null;

    const imageUrl = post.image?.startsWith('http') 
      ? post.image 
      : `https://www.legassystudio.com${post.image || '/img/blog/coverup-guide.jpg'}`;

    return {
      title: seo.title,
      description: seo.description,
      keywords: Array.isArray(seo.keywords) ? seo.keywords.join(', ') : seo.keywords,
      language: locale,
      robots: "index, follow",
      authors: [{ name: post.author?.name || "Legassy Studio" }],
      publisher: "Legassy Studio",
      alternates: {
        canonical: seo.canonical || `https://www.legassystudio.com/${locale}/blog/${slug}`,
        languages: {
          [locale]: `/${locale}/blog/${slug}`,
          ...(otherSlug && { [otherLocale]: `/${otherLocale}/blog/${otherSlug}` }),
          "x-default": locale === 'es'
            ? `/es/blog/${slug}`
            : (otherSlug ? `/es/blog/${otherSlug}` : `/en/blog/${slug}`)
        }
      },
      openGraph: {
        title: seo.title,
        description: seo.description,
        url: seo.canonical || `https://www.legassystudio.com/${locale}/blog/${slug}`,
        siteName: 'Legassy Studio',
        images: [
          {
            url: imageUrl,
            width: 1376,
            height: 768,
            alt: seo.title,
          }
        ],
        locale: locale === 'es' ? 'es_CO' : 'en_US',
        type: 'article',
      },
      twitter: {
        card: 'summary_large_image',
        title: seo.title,
        description: seo.description,
        images: [imageUrl],
      }
    };
  } catch (error) {
    console.error(`Error generating metadata for slug "${slug}" in locale "${locale}":`, error);
    return {
      title: 'Blog Post',
      description: 'Blog post'
    };
  }
}

// Posts relacionados: se leen del bloque "Sigue leyendo" (generado por scripts/blog-interlinking.js)
function getRelatedPosts(contentHtml, locale) {
  const block = contentHtml?.split("<!-- related:start -->")[1]?.split("<!-- related:end -->")[0] || "";
  const prefix = `/${locale}/blog/`;
  const related = [];
  for (const [, href, label] of block.matchAll(/<a href="([^"]+)">(.*?)<\/a>/g)) {
    if (!href.startsWith(prefix)) continue;
    const meta = getPostBySlug(href.slice(prefix.length), locale);
    if (meta?.published) {
      related.push({
        href,
        title: label.replace(/<[^>]+>/g, ""),
        image: getThumbSrc(meta.image),
        label: meta.label?.[locale],
      });
    }
  }
  return related;
}

export default async function BlogPostPage({ params: { locale, slug } }) {
  if (!isValidSlug(slug)) notFound();

  const { t, resources } = await initTranslations(locale, i18nNameSpaces);

  // Cargar contenido del post
  let postContent;
  try {
    postContent = await getBlogPostBySlug(slug, locale);
  } catch (error) {
    console.error(`Error loading post with slug "${slug}" in locale "${locale}":`, error);
    notFound();
  }

  // Si no se encontró el post, mostrar 404
  if (!postContent) {
    notFound();
  }

  // Preparar traducciones para componentes comunes
  const DoYouWantToBeTranslations = {
    title: t("home:do_you_want_to_be.title"),
    title_decorator: t("home:do_you_want_to_be.title_decorator"),
    tag1: t("home:do_you_want_to_be.tags.tag_1"),
    tag2: t("home:do_you_want_to_be.tags.tag_2"),
    tag3: t("home:do_you_want_to_be.tags.tag_3"),
    cta_label: t("home:do_you_want_to_be.cta_label"),
    cta: t("home:do_you_want_to_be.cta"),
  };

  const DoYouWantToWorkTranslations = {
    title: t("home:do_you_want_to_work.title"),
    paragraph: t("home:do_you_want_to_work.paragraph"),
    cta: t("home:do_you_want_to_work.cta"),
  };

  const BookConsultTranslations = {
    section_title: t("home:book_consultation.section_title"),
    title: t("home:book_consultation.title"),
    title_decorator: t("home:book_consultation.title_decorator"),
    title_end: t("home:book_consultation.title_end"),
    cta: t("home:book_consultation.cta"),
    contact_text: t("home:book_consultation.contact_text"),
    email_label: t("home:book_consultation.email_label"),
    info_title: t("home:book_consultation.info_title"),
    confirm_phone_form: t("home:book_consultation.confirm_phone_form"),
    error_phone_form: t("home:book_consultation.error_phone_form"),
    confirm_email_form: t("home:book_consultation.confirm_email_form"),
    error_email_form: t("home:book_consultation.error_email_form"),
  };

  return (
    <>
      <TranslationsProvider
        resources={resources}
        locale={locale}
        namespaces={i18nNameSpaces}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(buildBlogPostSchema(postContent, locale)).replace(/</g, "\\u003c"),
          }}
        />
        <BlogArticle
          content={postContent}
          locale={locale}
          relatedPosts={getRelatedPosts(postContent.contentHtml, locale)}
        />
        <DoYouWantToBe translations={DoYouWantToBeTranslations} />
        <DoYouWantToWork translations={DoYouWantToWorkTranslations} />
        <div className="flex flex-col items-center w-full">
          <BookConsult translations={BookConsultTranslations} locale={locale} />
        </div>
      </TranslationsProvider>
    </>
  );
}
