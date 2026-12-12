import PostForm from "@/components/PostForm";
import { redirect } from "next/navigation";

export default function NewPost() {
  return (
    <div>
      <h1>Create new post</h1>

      <PostForm
        onSuccess={async (id) => {
          "use server";
          redirect(`/blog/${id}`);
        }}
      />
    </div>
  );
}