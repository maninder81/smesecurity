import { notFound } from "next/navigation";
import Link from "next/link";
import { getAllPosts, getPostBySlug, categoryLabels } from "@/lib/blog";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button-variants";
import { cn } from "@/lib/utils";
import { ArrowLeft, Calendar, Clock, User } from "lucide-react";
import { NewsletterSignup } from "@/components/shared/NewsletterSignup";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      publishedTime: post.date,
      authors: [post.author],
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://smesecurity.com";
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    author: {
      "@type": "Person",
      name: post.author,
    },
    publisher: {
      "@type": "Organization",
      name: "SME Security",
      url: BASE_URL,
    },
    url: `${BASE_URL}/blog/${slug}`,
    keywords: post.tags.join(", "),
  };

  // Simple markdown-like rendering (for MVP without full MDX pipeline)
  const htmlContent = post.content
    .replace(/^### (.*$)/gim, '<h3 class="text-lg font-semibold text-navy mt-6 mb-2">$1</h3>')
    .replace(/^## (.*$)/gim, '<h2 class="text-xl font-bold text-navy mt-8 mb-3">$1</h2>')
    .replace(/^# (.*$)/gim, '<h1 class="text-2xl font-bold text-navy mt-8 mb-4">$1</h1>')
    .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.*?)\*/g, "<em>$1</em>")
    .replace(/^- (.*$)/gim, '<li class="ml-4 list-disc text-muted-foreground">$1</li>')
    .replace(/^(\d+)\. (.*$)/gim, '<li class="ml-4 list-decimal text-muted-foreground">$2</li>')
    .replace(/\n\n/g, '</p><p class="text-muted-foreground leading-relaxed mb-4">')
    .replace(/^(?!<[hlo])/gm, "");

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <Link
        href="/blog"
        className="mb-6 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-navy"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Blog
      </Link>

      <article>
        <header className="mb-8">
          <Badge
            variant="outline"
            className="mb-3 text-xs text-blue border-blue/20"
          >
            {categoryLabels[post.category] || post.category}
          </Badge>
          <h1 className="text-3xl font-bold text-navy sm:text-4xl">
            {post.title}
          </h1>
          <p className="mt-2 text-lg text-muted-foreground">
            {post.description}
          </p>
          <div className="mt-4 flex items-center gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              <Calendar className="h-4 w-4" />
              {new Date(post.date).toLocaleDateString("en-GB", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              {post.readingTime}
            </span>
            <span className="flex items-center gap-1">
              <User className="h-4 w-4" />
              {post.author}
            </span>
          </div>
        </header>

        <div
          className="prose prose-slate max-w-none"
          dangerouslySetInnerHTML={{
            __html: `<p class="text-muted-foreground leading-relaxed mb-4">${htmlContent}</p>`,
          }}
        />

        <div className="mt-8 flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <Badge key={tag} variant="secondary" className="text-xs">
              {tag}
            </Badge>
          ))}
        </div>
      </article>

      <div className="mt-12 rounded-xl border bg-blue/5 border-blue/20 p-6 text-center">
        <h3 className="text-lg font-semibold text-navy">
          Need help implementing these recommendations?
        </h3>
        <p className="mt-1 text-muted-foreground">
          Our team can help you put these security measures in place.
        </p>
        <Link href="/contact" className={cn(buttonVariants(), "mt-4 bg-blue hover:bg-blue/90")}>
          Talk to Our Team
        </Link>
      </div>

      <div className="mt-12">
        <NewsletterSignup />
      </div>
    </div>
  );
}
