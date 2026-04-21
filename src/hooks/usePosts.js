import { useCallback } from "react";
import { useDispatch, useSelector } from "react-redux"
import { clearPostError, clearSelectedPost, clearSuccessMsg, createPost, deletePost, fetchPostById, fetchPosts, incrementViews, updatePost } from "../features/posts/postsSlice";

const usePosts = () => {
    const dispatch = useDispatch();  

    const {
        posts,
        selectedPost,
        loading,
        saving,
        error,
        successMsg,
    } = useSelector ((state) =>state.posts);

    const loadPosts = useCallback (
        () => dispatch (fetchPosts ()),
        [dispatch]
    );

    const loadPostById = useCallback (
        (id) => dispatch (fetchPostById (id)),
        [dispatch]
    );

    const addPost = useCallback (
        (postData) => dispatch (createPost (postData)),
        [dispatch]
    );

    const editPost = useCallback (
        (postData) => dispatch (updatePost (postData)),
        [dispatch]
    );

    const incrementView = useCallback (
        (id) => dispatch (incrementViews (id)),
        [dispatch]
    );

    const removePost = useCallback (
        (id) => dispatch (deletePost (id)),
        [dispatch]
    );

    const clearError = useCallback (() => dispatch (clearPostError()) , [dispatch]);
    const clearSuccess = useCallback (() => dispatch (clearSuccessMsg()) , [dispatch]);
    const clearSelected = useCallback (() => dispatch (clearSelectedPost()) , [dispatch]);

    return {
        posts,
        selectedPost,
        loading,
        saving,
        error,
        successMsg,
        loadPosts,
        loadPostById,
        addPost,
        editPost,
        incrementView,
        removePost,
        clearError,
        clearSuccess,
        clearSelected,
    };
};

export default usePosts;