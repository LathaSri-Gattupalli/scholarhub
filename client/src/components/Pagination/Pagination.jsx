import "./Pagination.css";

const Pagination = ({
  page,
  totalPages,
  setPage,
}) => {

  if (totalPages <= 1) return null;

  return (

    <div className="pagination">

      <button
        disabled={page===1}
        onClick={()=>setPage(page-1)}
      >
        Previous
      </button>

      {

        [...Array(totalPages)].map((_,index)=>(

          <button

            key={index}

            className={
              page===index+1 ? "active":""
            }

            onClick={()=>setPage(index+1)}

          >

            {index+1}

          </button>

        ))

      }

      <button

        disabled={page===totalPages}

        onClick={()=>setPage(page+1)}

      >

        Next

      </button>

    </div>

  );

};

export default Pagination;