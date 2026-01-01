import ReactPaginate from "react-paginate";
import { useSearchParams } from "react-router-dom";

interface paginateProps {
  itemsPerPage: number;
  total_Record_Count: number;
  parentClassName?: string;
  details?: any;
  handlePagination?: Function;
}

function Pagination({
  itemsPerPage,
  parentClassName,
  details,
  total_Record_Count,
  handlePagination,
}: paginateProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const pageCount = Math.ceil(total_Record_Count / itemsPerPage);

  const handlePageClick = (e: any) => {
    searchParams.set("PageNumber", e.selected + 1);
    setSearchParams(searchParams);
    handlePagination && handlePagination(e.selected + 1);
  };

  return (
    <>
      {pageCount > 1 && (
        <div
          className={`${
            details
              ? "d-flex flex-column flex-sm-row justify-content-center justify-content-sm-between align-items-center flex-wrap card-footer py-4 px-3 py-sm-6 px-sm-6"
              : ""
          } `}
        >
          {details && (
            <div className="fs-6 fw-semibold text-gray-700 mb-3 mb-sm-0">
              {details.page_Number * details.page_Size < total_Record_Count
                ? `Showing ${(details.page_Number - 1) * 10 + 1} to ${
                    details.page_Number * 10
                  } of entries ${total_Record_Count}`
                : `Showing ${
                    (details.page_Number - 1) * 10 + 1
                  } to ${total_Record_Count} of entries ${total_Record_Count}`}
            </div>
          )}
          <div className={parentClassName ? parentClassName : "pb-8"}>
            <ReactPaginate
              breakLabel="..."
              onPageChange={handlePageClick}
              pageCount={pageCount}
              pageRangeDisplayed={1}
              marginPagesDisplayed={2}
              nextLabel={<i className="next"></i>}
              previousLabel={<i className="previous"></i>}
              containerClassName="pagination"
              activeClassName="active"
              pageClassName="page-item"
              pageLinkClassName="page-link"
              breakClassName="page-item"
              breakLinkClassName="page-link d-flex align-items-center justify-content-center"
              nextClassName="page-item next"
              previousClassName="page-item previous"
              disabledClassName="disabled"
              disabledLinkClassName="disabled"
              nextLinkClassName="page-link"
              previousLinkClassName="page-link"
              forcePage={
                searchParams.get("PageNumber")
                  ? Number(searchParams.get("PageNumber")) - 1
                  : 0
              }
            />
          </div>
        </div>
      )}
    </>
  );
}

export default Pagination;
