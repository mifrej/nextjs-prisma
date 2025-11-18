import prisma from "@/lib/prisma";

export default async function Pages() {
  const pages = await prisma.page.findMany({
    include: {
      author: true,
    },
  });

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 flex flex-col items-center justify-center -mt-16">
      <h1 className="text-4xl font-bold mb-8 font-sans text-gray-900 dark:text-gray-100">
        Pages
      </h1>
      <ul className="font-sans max-w-2xl space-y-4">
        {pages.map((page) => (
          <li key={page.id}>
            <span className="font-semibold text-gray-900 dark:text-gray-100">{page.title}</span>
            <span className="text-sm text-gray-600 dark:text-gray-400 ml-2">
              by {page.author.name}
            </span>
          </li>
        ))}
      </ul>
      <a type="button" href="/pages/new" className="mt-6 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600">Create New Page</a>
    </div>
  );
}
