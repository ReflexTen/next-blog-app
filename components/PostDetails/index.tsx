"use client";

import { useRouter } from "next/navigation";
import { deletePost } from "@/actions/postActions";

interface IProps {
    postInfo: {
        title: string;
        body: string;
        id: string
    }
}

const PostDetails = ({ postInfo }: IProps) => {
    const { body, id, title } = postInfo;

    const router = useRouter();

    return (
        <div className="post-details">
            <div className="post-details__header">
                <p className="post-details__eyebrow">Blog post</p>
                <h1 className="post-details__title">{title}</h1>
            </div>

            <div className="post-details__body">
                <p>{body}</p>

                <div className="post-details__actions">
                    <button
                        className="post-details__edit"
                        onClick={() => router.push(`/blog/edit/${id}`)}
                    >
                        Редактировать пост
                    </button>

                    <button className="post-details__delete"
                        type="submit" onClick={() => deletePost(id)}>
                        Удалить пост
                    </button>
                </div>
            </div>
        </div>
    );
};

export default PostDetails;