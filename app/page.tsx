import prisma from '@/lib/prisma'

export default async function Home() {
  const users = await prisma.user.findMany();
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 flex flex-col items-center justify-center -mt-16">
      <h1 className="text-4xl font-bold mb-8 font-sans text-gray-900 dark:text-gray-100">
        My Pages App
      </h1>
      <h2 className="text-2xl font-semibold mb-4 font-sans text-gray-800 dark:text-gray-200">
        Users List
      </h2>
      <ol className="list-decimal list-inside font-sans text-gray-800 dark:text-gray-200">
        {users.map((user) => (
          <li key={user.id} className="mb-2">
            {user.name}
          </li>
        ))}
      </ol>
      <a type="button" href="/pages" className="mt-6 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">Go to Pages</a>
      <a type="button" href="/pages/new" className="mt-6 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600">Create New Page</a>
    </div>
  );
}
