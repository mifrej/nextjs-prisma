import Form from "next/form";
import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export default function NewPage() {
  async function createPage(formData: FormData) {
    "use server";

    const title = formData.get("title") as string;
    const content = formData.get("content") as string;

    await prisma.page.create({
      data: {
        title,
        content,
        authorId: 1,
      },
    });

    revalidatePath("/pages");
    redirect("/pages");
  }

  return (
    <div className="max-w-2xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-6 text-gray-900 dark:text-gray-100">Create New Page</h1>
      <Form action={createPage} className="space-y-6">
        <div>
          <label htmlFor="title" className="block text-lg mb-2 text-gray-800 dark:text-gray-200">
            Title
          </label>
          <input
            type="text"
            id="title"
            name="title"
            placeholder="Enter your page title"
            className="w-full px-4 py-2 border rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
          />
        </div>
        <div>
          <label htmlFor="content" className="block text-lg mb-2 text-gray-800 dark:text-gray-200">
            Content
          </label>
          <textarea
            id="content"
            name="content"
            placeholder="Write your page content here..."
            rows={6}
            className="w-full px-4 py-2 border rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
          />
        </div>
        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-3 rounded-lg hover:bg-blue-600"
        >
          Create New Page
        </button>
      </Form>
    </div>
  );
}
