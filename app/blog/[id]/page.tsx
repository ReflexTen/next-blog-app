import { getPostsById } from "@/services/getPosts";
import PostDetails from "@/components/PostDetails";
import { Metadata } from "next";

interface IProps {
  params: Promise<{
    id: string;
  }>;
}

interface IPosts {
  id: string;
  title: string;
  body: string;
}

const getPostData = async (id: string): Promise<IPosts | null> => {
  const res = await getPostsById(id);
  return res;
};

export const generateMetadata = async ({ params }: IProps): Promise<Metadata> => {
  const { id } = await params;
  const postInfo = await getPostData(id);

  return {
    title: `Post - ${postInfo?.title}| Next App`
  };
};

const Post = async ({ params }: IProps) => {
  const { id } = await params;

  const postInfo = await getPostData(id);

  console.log(postInfo);


  if (!postInfo) {
    return <>Ошибка получения данных</>
  }

  return <PostDetails postInfo={postInfo} />;
};

export default Post;
