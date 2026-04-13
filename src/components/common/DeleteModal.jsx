const DeleteModal = ({ post , onConfirm , onCancel }) => (
    <div className="modal-overlay">
        <div className="modal">
            <h2>Delete the post ? </h2>
            <p> "{ post?.title}" will  be permanently removed.
                This action cannot be undone.
            </p>
            <div className="modal-actions">
                <button className="btn btn-outline" onClick={onCancel}>
                    Cancel 
                </button>
                <button className="btn btn-danger" onClick = {onConfirm}>
                    Delete Post
                </button>
            </div>
        </div>
    </div>
);

export default DeleteModal;