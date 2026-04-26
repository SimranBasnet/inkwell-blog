import { useNavigate, useParams } from "react-router-dom";
import useAuth from "../../hooks/useAuth";
import usePosts from "../../hooks/usePosts";
import { useEffect, useRef, useState } from "react";
import ROUTES from "../../routes/routePaths";
import Loader from "../../components/common/Loader";
import Alert from "../../components/common/Alert";
import PostDetail from '../../pages/blog/PostDetail';
import DeleteModal from '../../components/common/DeleteModal';
import usePageTitle from "../../hooks/usePageTitle";
  
const PostDetailPage = () => {
    usePageTitle('Post');

    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();
    const {
        selectedPost,
        loading,
        error,
        loadPostById,
        removePost,
        clearSelected,
        incrementView,
    } = usePosts ();

    const [deletedTarget, setDeletedTarget] = useState(null);
    const [deleting , setDeleting] = useState(false); //Modal loading
    const hasIncremented = useRef(false);  //View count once/visit

    useEffect(() => {
        loadPostById(id);                                                       //sets selectedPost

        if(!hasIncremented.current){
            hasIncremented.current = true;
            incrementView(id);                                                // once per load
        }

        return () => 
            clearSelected();                                                  // cleanup unmount
    }, [id]);
        
    const handleDelete = async () => {
        if (! deletedTarget) return;
        setDeleting(true);
        await removePost(deletedTarget.id);
        setDeleting(false);
        setDeletedTarget(null);
        navigate(ROUTES.HOME);                                                 //Reset
    };

    if (loading ) {
        return (
            <div className="page-md">
                <Loader text="Loading post..." />
            </div>
        );
    }

    if (error) {
        return (
            <div className="page-md">
                <Alert type = "error"> {error} </Alert>
                <button
                className="btn btn-outline"
                onClick={() => navigate(ROUTES.HOME)}
                style={{ marginTop: '1rem'}}
                >
                   ← Back to Home
                </button>
            </div>
        );
    }

    if (! selectedPost) {
        return (
            <div className="page-md">
                <div className="empty-state">
                    <div className="icon">🔍</div>
                    <h3>Post not Found</h3>
                    <p>This post may have been deleted or moved.</p>
                    <button
                    className="btn btn-outline"
                    onClick={() => navigate(ROUTES.HOME)}
                    >
                        Back to Home
                    </button>
                </div>
            </div>
        );
    }

    return(
        <div className="page-md">
{deletedTarget && (
                <DeleteModal
                  post={deletedTarget}
                  onConfirm={handleDelete}
                  onCancel={() => setDeletedTarget(null)}
                  loading={deleting}
                />
            )}

            <PostDetail
            post = {selectedPost}
            currentUser = {user}
            onDelete = { (post) => setDeletedTarget(post)}
            />
        </div>
    );

};
export default PostDetailPage;
     