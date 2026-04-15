
const Pagination = ({ currentPage , totalPagess , onPageChange }) => {

    if (!totalPagess || totalPagess<= 1) return null;

return (
    <div className = "pagination">
        <button 
         className="page-btn"
         onClick={() => onPageChange (currentPage - 1)}
         disabled = {currentPage === 1}
        >
             Prev
        </button>

        {Array.from ({ length: totalPagess  } , (_, i) => i + 1).map ((page) =>(
            <button
            key = {page}
            className = {`page-btn ${currentPage === page ? 'current' : ''}`}
            onClick={() => onPageChange(page)}
            >
                {page}
            </button>
        ))}

        <button
        className = 'page-btn'
        onClick={() => onPageChange (currentPage + 1)}
        disabled = {currentPage === totalPagess }
        >
            Next 
        </button>
    </div>
);
};

export default Pagination;