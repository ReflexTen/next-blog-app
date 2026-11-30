import Posts from "@/components/Posts";
import PostSearch from "@/components/PostSearch";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog | Next App",
};

const Blog = () => {
  return (
    <div>
      <h1>Blog</h1>

      <PostSearch />
      <Posts />
    </div>
  );
};

export default Blog;
