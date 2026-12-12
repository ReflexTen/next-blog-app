"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function createPost(formData: FormData) {
  const title = formData.get("title");
  const body = formData.get("body");

  if (typeof title !== "string" || typeof body !== "string" || !title.trim() || !body.trim()) {
    throw new Error("Заполните все поля");
  }

  const post = await prisma.post.create({
    data: { title: title.trim(), body: body.trim() },
  });

  redirect(`/blog/${post.id}`);
}

export async function editPost(id: string, formData: FormData) {
  const title = formData.get("title");
  const body = formData.get("body");

  if (typeof title !== "string" || typeof body !== "string" || !title.trim() || !body.trim()) {
    throw new Error("Заполните все поля");
  }

  const post = await prisma.post.update({
    where: { id },
    data: {
      title: title.trim(),
      body: body.trim(),
    },
  });

  redirect(`/blog/${post.id}`);
}

export async function deletePost(id: string) {
  await prisma.post.delete({
    where: { id },
  });

  redirect("/blog");
}
