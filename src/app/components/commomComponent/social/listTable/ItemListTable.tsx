import React, { ReactNode, useMemo } from "react";
import { useLocation, useSearchParams } from "react-router-dom";
import { KTCard } from "@src/_metronic/helpers";
import { getSearchParameter } from "@helpers/helperFunction";
import ItemListTableHeader from "./ItemListTableHeader";
import ItemListTableBody from "./ItemListTableBody";
import ItemsPerPage from "../pagination/ItemsPerPage";
import { Title } from "../../common/Title";
import "@src/app/components/commomComponent/social/pagination/styles/pagination.scss";
import "@src/_metronic/assets/sass/core/vendors/plugins/datatables/datatables.bundle.css";
import Pagination from "../../common/Pagination";

type Props = {
  className: string;
  tableData: any;
  headerData: { class: string; title: string; id?: string }[];
  actionIcon: { title: string; to: any; icon: any }[];
  title: string;
  updateItem?: Function;
  getListData: Function;
  addItem: string;
  loading?: any;
  error?: any;
  filterOptions?: any;
  optionValue?: any;
  handleOptionChange?: any;
  filterParam?: string;
  extraButton?: ReactNode;
  showFooter?: boolean;
  titleStyle?: string;
  backButtonPath?: string;
};

const ItemListTable: React.FC<Props> = ({
  className,
  tableData,
  headerData,
  title,
  actionIcon,
  updateItem,
  getListData,
  addItem,
  loading,
  error,
  filterOptions,
  optionValue,
  handleOptionChange,
  filterParam,
  extraButton,
  showFooter,
  titleStyle,
  backButtonPath,
}) => {
  const [searchParam, setSearchParam] = useSearchParams();
  const location = useLocation();
  const searchObj = useMemo(
    () => getSearchParameter(searchParam),
    [searchParam]
  );

  async function updateList(item: any) {
    updateItem && (await updateItem({ isActive: !item.isActive }, item.id));
    await getListData(searchObj);
  }

  const handleSorting = async (e: any) => {
    if (e.target.id !== "NULL") {
      if (
        location.pathname.includes("users") ||
        location.pathname.includes("template") ||
        location.pathname.includes("ai-logs")
      ) {
        let orderby = searchParam.get("SortType") || "Asc";
        setSearchParam({
          ...searchObj,
          SortColumn: e.target.id,
          SortType: orderby === "Asc" ? "Desc" : "Asc",
        });

        await getListData({
          ...searchObj,
          SortColumn: e.target.id,
          SortType: orderby === "Asc" ? "Desc" : "Asc",
        });
      } else {
        let orderby = searchParam.get("SortType") || "Asc";
        setSearchParam({
          ...searchObj,
          SortColumn: e.target.id,
          SortType: orderby === "Asc" ? "Desc" : "Asc",
        });
        await getListData({
          ...searchObj,
          SortColumn: e.target.id,
          SortType: orderby === "Asc" ? "Desc" : "Asc",
        });
      }
    }
  };

  const handlePageSize = (pageSize: any) => {
    updateDataFromFilters({ PageNumber: 1, pagesize: pageSize });
  };

  const handleSearch = async (searchValue: any) => {
    setSearchParam({ search: searchValue });
    await getListData({ search: searchValue });
  };

  const handlePagination = (page: number) => {
    updateDataFromFilters({ PageNumber: page });
  };

  const updateDataFromFilters = async (newFilter: object) => {
    setSearchParam({ ...searchObj, ...newFilter });
    await getListData({ ...searchObj, ...newFilter });
  };

  const sortingColumn = (columnName: any) => {
    if (
      searchParam.get("SortType") === "Desc" &&
      searchParam.get("SortColumn") === columnName
    ) {
      return <i className="fa-solid fa-arrow-down-long"></i>;
    }
    return <i className="fa-solid fa-arrow-up-long"></i>;
  };

  return (
    <>
      <div className="d-flex gap-4 justify-content-between pb-4 align-items-center table-header-parent">
        {title && (
          <Title
            titleName={title}
            breadcrumbClass="d-none"
            backbtnClass={backButtonPath ? "" : "d-none"}
            styleDiv={titleStyle}
            {...(backButtonPath && { path: backButtonPath })}
          >
            <ItemListTableHeader
              handleSearchData={handleSearch}
              searchValue={searchParam.get("search")}
              addItem={addItem}
              showAddButton={title !== "Users"}
              title={title}
              filterOptions={filterOptions}
              optionValue={optionValue}
              handleOptionChange={handleOptionChange}
              filterParam={filterParam}
              extraButton={extraButton}
            />
          </Title>
        )}
      </div>
      <KTCard>
        <ItemListTableBody
          sortingColumn={sortingColumn}
          headerData={headerData}
          tableData={tableData}
          actionIcon={actionIcon}
          updateList={updateList}
          handleSorting={handleSorting}
          sortingOrder={
            searchParam.get("SortType") || searchParam.get("SortType") || "Asc"
          }
          sortByColumn={
            searchParam.get("SortColumn") || searchParam.get("SortColumn")
          }
          error={error}
          loading={loading}
        />

        {tableData?.success && showFooter !== false && (
          <div className="d-flex flex-row justify-content-between card-footer border-0 pt-0">
            <ItemsPerPage
              handleClick={handlePageSize}
              pageSize={searchObj.pagesize}
            />
            {/* {tableData?.data?.records !== null &&
              tableData.data.records.length > 0 && (
                <div className="d-flex justify-content-center align-items-center py-3">
                  <Paginate
                    itemsPerPage={Number(searchObj.pagesize) || 10}
                    itemLength={Number(
                      tableData?.data?.total_Record_Count ||
                        tableData?.data?.total_record_count
                    )}
                    currentPage={Number(searchObj.PageNumber || 1)}
                    handleClick={handlePagination}
                  />
                </div>
              )} */}

            <Pagination
              total_Record_Count={tableData?.data?.total_Record_Count}
              itemsPerPage={Number(searchObj.pagesize) || 10}
              details={tableData?.data}
              parentClassName=" "
              handlePagination={handlePagination}
            />
          </div>
        )}
      </KTCard>
    </>
  );
};

export default ItemListTable;
