import Posts from "@/components/Posts";
import PostSearch from "@/components/PostSearch";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Blog | Next App",
};

const Blog = () => {
  return (
    <div>
      <h1>Blog</h1>
      <Link href="/blog/new">Add new post</Link>
      {/* <PostSearch /> */}
      <Posts />
    </div>
  );
};

export default Blog;
