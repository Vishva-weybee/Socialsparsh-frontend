import { FC } from "react";

type props = {
  handleClick: any;
  pageSize: number;
};
const ItemsPerPage: FC<props> = ({ handleClick, pageSize }) => {
  const onChangeHandler = (e: any) => {
    handleClick(e.target.value);
  };

  return (
    <div className="d-flex flex-row align-items-center">
      {/* <span className="text-gray-400 me-3">Page Size :</span> */}
      <select
        name="status"
        data-control="select2"
        data-hide-search="true"
        aria-controls="kt_inbox_listing"
        className="form-select form-select-sm form-select-solid"
        // className='bg-light-primary text-primary border-transparent form-select form-select-sm form-select-white w-70px'
        onChange={onChangeHandler}
        value={pageSize}
      >
        <option value={10}>10</option>
        <option value={30}>30</option>
        <option value={50}>50</option>
        <option value={80}>80</option>
        <option value={100}>100</option>
      </select>
    </div>
  );
};

export default ItemsPerPage;
