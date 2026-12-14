import PostForm from "@/components/PostForm";

export default async function EditPostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  console.log(id);


  return (
    <div>
      <h1>Edit new post</h1>

      <PostForm id={id} edit />
    </div>
  );
}