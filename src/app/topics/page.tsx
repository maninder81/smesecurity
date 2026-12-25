import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { getTopics } from "@/lib/news/queries";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Topics — Browse Security News by Topic",
  description:
    "Browse SME-focused cybersecurity news by topic: ransomware, phishing, data breaches, compliance, cloud security and more.",
};

export default async function TopicsPage() {
  const topics = await getTopics();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-foreground sm:text-4xl">Topics</h1>
      <p className="mt-2 text-lg text-muted-foreground">
        Follow the threats and issues that matter to your business.
      </p>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {topics.map((topic) => (
          <Link key={topic.slug} href={`/topics/${topic.slug}`}>
            <Card className="h-full transition-shadow hover:shadow-lg">
              <CardHeader className="pb-2">
                <h2 className="text-lg font-semibold text-foreground">{topic.name}</h2>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground line-clamp-3">
                  {topic.description}
                </p>
                <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-blue">
                  View coverage <ArrowRight className="h-3 w-3" />
                </span>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
