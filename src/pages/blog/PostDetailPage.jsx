import { useNavigate, useParams } from "react-router-dom";
import useAuth from "../../hooks/useAuth";
import usePosts from "../../hooks/usePosts";
import { useEffect, useRef, useState } from "react";
import ROUTES from "../../routes/routePaths";
import Loader from "../../components/common/Loader";
import Alert from "../../components/common/Alert";
import PostDetail from '../../pages/blog/PostDetail';
import DeletedModal from '../../components/common/DeleteModal'
import usePageTitle from "../../hooks/usePageTitle";
  
const PostDetailPage = () => {
    usePageTitle('Post');

    const { id } = useParams ();
    const navigate = useNavigate();
    const { auth } = useAuth();
    const {
        selectedPost,
        loading,
        error,
        loadPostById,
        removePost,
        clearSelected,
        incrementView,
    } = usePosts ();

    const [deletedTarget , setDeletedTarget] = useState(null);
    const [deleting , setDeleting] = useState(false);
    const hasIncremented = useRef(false);

    useEffect(() => {
        loadPostById(id);

        if(!hasIncremented.current){
            hasIncremented.current = true;
            incrementView(id);
        }

        return () => 
            clearSelected();
    }, [id]);
        
    const handleDelete = async () => {
        if (! deletedTarget) return;
        setDeleting (true);
        await removePost (deletedTarget.id);
        setDeleting(false);
        setDeletedTarget(null);
        navigate(ROUTES.HOME);
    };

    if (loading ) {
        return (
            <div className="page-md">
                <Loader text = "Loading post.."/>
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
                <DeletedModal
                post = {deletedTarget}
                onConfirm = {handleDelete}
                onCancel = {() => setDeletedTarget(null)}
                />
            )}

            <PostDetail
            post = {selectedPost}
            currentUser = {auth}
            onDelete = { (post) => setDeletedTarget(post)}
            />
        </div>
    );

};
export default PostDetailPage;
     