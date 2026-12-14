import { createPost, editPost } from "@/actions/postActions";

interface IProps {
    onSuccess?: (id?: number) => Promise<void>;
    edit?: boolean
    id?: string
}

export default function PostForm({ edit, id, onSuccess }: IProps) {


    return (
        <form className="post-form" action={edit ? editPost.bind(null, id!) : createPost}>
            <input type="text" placeholder="title" required name="title" />
            <textarea placeholder="content" required name="body" />
            <div>
                <button className="post-form__submit" type="submit">{edit ? 'Edit Post' : 'Add post'}</button>
            </div>
        </form>
    );
}
