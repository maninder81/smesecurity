import Link from "next/link";
import { getAllPosts, categoryLabels } from "@/lib/blog";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Calendar, Clock, User } from "lucide-react";

export const metadata = {
  title: "Blog — Threat Intelligence & Cybersecurity Guides",
  description:
    "Weekly threat alerts, compliance guides, and practical cybersecurity advice for small businesses.",
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-12">
        <h1 className="text-3xl font-bold text-navy sm:text-4xl">
          Blog & Threat Intelligence
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Stay informed with the latest threats, compliance updates, and
          practical security guides for SMEs.
        </p>
      </div>

      {/* Category filters */}
      <div className="mb-8 flex flex-wrap gap-2">
        <Badge variant="outline" className="cursor-pointer hover:bg-blue/10">
          All
        </Badge>
        {Object.entries(categoryLabels).map(([key, label]) => (
          <Badge
            key={key}
            variant="outline"
            className="cursor-pointer hover:bg-blue/10"
          >
            {label}
          </Badge>
        ))}
      </div>

      {posts.length === 0 ? (
        <div className="rounded-xl border bg-card p-12 text-center">
          <h2 className="text-xl font-semibold text-navy">
            Blog posts coming soon
          </h2>
          <p className="mt-2 text-muted-foreground">
            We&apos;re working on bringing you the latest cybersecurity insights
            for SMEs. Check back soon!
          </p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`}>
              <Card className="h-full transition-shadow hover:shadow-lg">
                <CardHeader className="pb-3">
                  <Badge
                    variant="outline"
                    className="w-fit text-xs text-blue border-blue/20"
                  >
                    {categoryLabels[post.category] || post.category}
                  </Badge>
                  <h2 className="mt-2 text-lg font-semibold text-navy leading-tight">
                    {post.title}
                  </h2>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground line-clamp-3">
                    {post.description}
                  </p>
                  <div className="mt-4 flex items-center gap-4 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {new Date(post.date).toLocaleDateString("en-GB", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {post.readingTime}
                    </span>
                    <span className="flex items-center gap-1">
                      <User className="h-3 w-3" />
                      {post.author}
                    </span>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
