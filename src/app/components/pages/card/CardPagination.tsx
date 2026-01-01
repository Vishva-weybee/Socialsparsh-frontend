import React, { Fragment, useState } from "react";
import ReactPaginate from "react-paginate";
import Pagination from "../../commomComponent/common/Pagination";

interface ItemsProps {
  currentItems: any;
  children: Function;
}

const Items: React.FC<ItemsProps> = ({ currentItems, children }) => {
  return (
    <>
      {currentItems?.map((x: any, i: number) => (
        <Fragment key={i}>{children(x)}</Fragment>
      ))}
    </>
  );
};

interface PaginatedItemsProps {
  itemsPerPage: number;
  data: any;
  children: Function;
}

const CardPagination: React.FC<PaginatedItemsProps> = ({
  itemsPerPage,
  data,
  children,
}) => {
  const [itemOffset, setItemOffset] = useState(0);
  const endOffset = itemOffset + itemsPerPage;
  const currentItems = data?.slice(itemOffset, endOffset);

  return (
    <>
      {currentItems?.length > 0 && (
        <>
          <Items currentItems={currentItems}>{children}</Items>

          <Pagination
            total_Record_Count={data?.length}
            itemsPerPage={itemsPerPage}
            parentClassName="mt-5"
          />
        </>
      )}
    </>
  );
};

export default CardPagination;
