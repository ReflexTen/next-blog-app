"use server";

import { prisma } from "@/lib/prisma";

export const getAllPosts = async () => {
  return prisma.post.findMany();
};

// export const getPostsBySearch = async (search: string) => {
//   const response = await fetch(`https://jsonplaceholder.typicode.com/posts?q=${search}`);

//   if (!response.ok) throw new Error("Unable to fetch posts.");

//   return response.json();
// };

export const getPostsById = async (id: string) => {
  return prisma.post.findUnique({
    where: { id },
  });
};
