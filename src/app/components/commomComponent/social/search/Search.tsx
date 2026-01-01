import { FC, useRef, useState } from "react";
import { KTSVG } from "../../../../../_metronic/helpers";

type props = {
  handleSearchData: Function;
  searchValue: any;
};

const Search: FC<props> = ({ searchValue, handleSearchData }) => {
  const inputRef = useRef<any>(null);
  const [inputValue, setInputValue] = useState(searchValue || "");

  // const handleKeyDown = (e: any) => {
  //     if (e.key === "Enter") {
  //         handleSearchData(e.target.value)
  //     }
  // }

  const handleOnChange = (e: any) => {
    setInputValue(e.target.value);
    handleSearchData(e.target.value);
  };

  return (
    <div className="d-flex align-items-center position-relative me-5">
      <KTSVG
        path="/media/icons/duotune/general/gen021.svg"
        className="svg-icon-3 position-absolute ms-3"
      />
      <input
        type="text"
        id="kt_filter_search"
        data-kt-inbox-listing-filter="search"
        // className="form-control form-control-solid w-175px ps-12 input-focus-border-line"
        className="form-control form-control-white w-200px ps-12 input-focus-border-line"
        // className='border-transparent bg-light-primary text-primary form-control-white form-control-sm w-150px ps-9 input-focus-border-line'
        placeholder="Search"
        value={inputValue}
        onChange={handleOnChange}
        // onKeyDown={handleKeyDown}
      />
      {/* <button onClick={handleClick}>Search</button> */}
    </div>
  );
};

export default Search;
