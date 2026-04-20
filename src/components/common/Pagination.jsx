
const Pagination = ({ currentPage , totalPages , onPageChange }) => {

    if (!totalPages || totalPages<= 1) return null;

return (
    <div className = "pagination">
        <button 
         className="page-btn"
         onClick={() => onPageChange (currentPage - 1)}
         disabled = {currentPage === 1}
        >
             Prev
        </button>

        {Array.from ({ length: totalPages  } , (_, i) => i + 1).map ((page) =>(     //creates [1,2,3,...]  array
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
        disabled = {currentPage === totalPages }
        >
            Next 
        </button>
    </div>
);
};

export default Pagination; 