import prisma from "@/lib/prisma";
import { notFound } from "next/navigation";

export default async function Post({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const page = await prisma.page.findUnique({
    where: { id: parseInt(id) },
    include: {
      author: true,
    },
  });

  if (!page) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 flex flex-col items-center justify-center -mt-16">
      <article className="max-w-2xl space-y-4 font-[family-name:var(--font-geist-sans)]">
        <h1 className="text-4xl font-bold mb-8 text-gray-900 dark:text-gray-100">{page.title}</h1>
        <p className="text-gray-600 dark:text-gray-400 text-center">by {page.author.name}</p>
        <div className="prose prose-gray dark:prose-invert mt-8 text-gray-800 dark:text-gray-200">
          {page.content || "No content available."}
        </div>
      </article>
    </div>
  );
}
