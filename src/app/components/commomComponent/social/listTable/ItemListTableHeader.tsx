import { FC, ReactNode } from "react";
import { Link } from "react-router-dom";
import { ADD } from "../../../../helpers/GlobalConstants";
import Search from "../search/Search";
import { Form } from "react-bootstrap";
import { useSearchObj } from "@src/app/hooks/useSearchObj";

type props = {
  addItem: any;
  searchValue: any;
  handleSearchData: any;
  title?: any;
  showAddButton: boolean;
  filterOptions?: any;
  optionValue?: any;
  handleOptionChange?: any;
  filterParam?: string;
  extraButton?: ReactNode;
};

const ItemListTableHeader: FC<props> = ({
  addItem,
  searchValue,
  handleSearchData,
  showAddButton,
  filterOptions,
  optionValue,
  handleOptionChange,
  filterParam,
  extraButton,
}) => {
  const { searchObj } = useSearchObj();
  return (
    <div className="d-flex  align-items-center table-header-toolbar justify-content-end">
      <Search searchValue={searchValue} handleSearchData={handleSearchData} />
      {localStorage.getItem("role") === "Admin" && showAddButton && (
        <Link to={addItem} className="btn btn-sm btn-primary">
          {ADD}
        </Link>
      )}

      {filterOptions && (
        <Form.Select
          aria-label="Choose Status"
          className="form-select"
          value={
            filterParam === "StatusId" && searchObj.IsPaid === "true"
              ? "paid"
              : filterParam && searchObj[filterParam]
              ? searchObj[filterParam]
              : ""
          }
          onChange={handleOptionChange}
        >
          <option value="">All</option>
          {filterOptions.map((option: any) => {
            return (
              <option value={option.id} key={option?.id}>
                {option[`${optionValue}`]}
              </option>
            );
          })}
        </Form.Select>
      )}
      <div className="d-flex">{extraButton}</div>
    </div>
  );
};

export default ItemListTableHeader;
