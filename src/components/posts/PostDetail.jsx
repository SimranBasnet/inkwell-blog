
import { useNavigate} from "react-router-dom";
import ROUTES from "../../routes/routePaths";


const PostDetail = ({post, currentUser , onDelete }) => {
    const navigate = useNavigate();

    const isAuthor = currentUser?.id === post?.userId || currentUser?.role === 'admin';    //determin if action button should be shown

    return (
        <div className="post-detail">
            <button 
            className="btn btn-outline"
            onClick = {() => navigate(ROUTES.HOME)}
            >
                 ← Back 
            </button>

            <article>
                <h1>{post.title}</h1>
                <p className="post-meta">
                    {post.author}.{post.date}
                </p>
                <div className="post-content">
                    {post.content}
                </div>
            </article>


            {isAuthor && (
                <div className = "post-action">
                    <button 
                    className = "btn btn-outline"
                    onClick = {() => navigate(`${ROUTES.EDIT_POST}/${post.id}`)}
                    >
                        Edit
                    </button>
                    <button className="btn btn-danger"
                    onClick = {() => onDelete(post) }
                    >
                        Delete
                    </button>
                </div>
            )}
        </div>
    )
}


export default PostDetail;


