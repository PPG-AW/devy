import { notFound } from "next/navigation";
import { getTopic, TOPICS } from "@/content";
import TopicNav from "@/components/TopicNav";

export function generateStaticParams() {
  return TOPICS.map((t) => ({ slug: t.slug }));
}

export default async function TopicLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const topic = getTopic(slug);
  if (!topic) notFound();

  return (
    <div>
      <TopicNav slug={topic.slug} title={topic.title} emoji={topic.emoji} accent={topic.accent} />
      {children}
    </div>
  );
}
