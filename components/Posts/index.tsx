"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useShallow } from "zustand/react/shallow";
import { usePosts } from "@/store";

const Posts = () => {
  const [posts, loading, getAllPosts] = usePosts(useShallow((state) => [state.posts, state.loading, state.getAllPosts]));

  useEffect(() => { getAllPosts(); }, [getAllPosts]);

  if (loading) return <h3 className="posts__loading">Loading...</h3>;

  return <ul className="posts-list">
    {posts.map((item) => <li key={item.id}><Link href={`/blog/${item.id}`}>{item.title}</Link></li>)}
  </ul>;
};
export default Posts;
