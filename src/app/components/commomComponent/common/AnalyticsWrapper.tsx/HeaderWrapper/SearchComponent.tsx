import { KTSVG, useDebounce } from "@src/_metronic/helpers";
import { useSearchObj } from "@src/app/hooks/useSearchObj";
import { useState, useEffect } from "react";
import { useLocation } from "react-router";

const UsersListSearchComponent = () => {
  const { searchObj, setSearchParams, searchParams } = useSearchObj();
  const location = useLocation();
  const [searchTerm, setSearchTerm] = useState(
    searchParams.get("Search") || undefined
  );

  const [showClear, setShowClear] = useState<boolean>(
    searchParams.get("Search") ? true : false
  );
  const debouncedSearchTerm = useDebounce(searchTerm, 450);

  useEffect(() => {
    if (
      debouncedSearchTerm !== undefined &&
      searchTerm !== undefined &&
      searchTerm != searchParams.get("Search")
    ) {
      setShowClear(true);
      if (searchTerm) {
        setSearchParams({
          ...searchObj,
          PageNumber: "1",
          Search: searchTerm,
        });
      } else {
        const { Search, ...rest } = searchObj;
        setSearchParams({
          ...rest,
          PageNumber: "1",
        });
      }
    }
  }, [debouncedSearchTerm]);

  useEffect(() => {
    setSearchTerm(searchParams.get("Search") || undefined);
  }, [searchParams]);

  const clearSearch = () => {
    const { Search, ...ac } = searchObj;
    setSearchParams({ ...ac, PageNumber: "1" });
    setSearchTerm("");
    setShowClear(false);
  };

  useEffect(() => {
    if (searchParams.get("Search")) {
      setShowClear(true);
    } else {
      setShowClear(false);
    }
  }, [searchObj]);
  return (
    <div className="card-title m-0 form-control form-control-solid bg-light border-0 p-0">
      <div className="d-flex align-items-center position-relative">
        <KTSVG
          path="/media/icons/duotune/general/gen021.svg"
          className="svg-icon-1 position-absolute ms-6"
        />
        <input
          type="text"
          data-kt-user-table-filter="search"
          className="form-control form-control-solid bg-light w-250px ps-14 border-0"
          placeholder="Search"
          value={searchTerm || ""}
          onChange={(e: any) => setSearchTerm(e.target.value)}
        />
      </div>
      {showClear && (
        <button
          className={`btn btn-sm btn-icon btn-bg-light h-100 range-close-btn p-0 pe-4`}
          onClick={clearSearch}
        >
          <KTSVG
            path="/media/icons/duotune/arrows/arr061.svg"
            className="svg-icon-2x"
          />
        </button>
      )}
    </div>
  );
};

export { UsersListSearchComponent };
