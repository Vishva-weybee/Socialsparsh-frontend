import { FC } from "react";
import { KTCardBody } from "@src/_metronic/helpers";
import Loader from "../../common/Loader";
import ErrorMessage from "@helpers/ErrorMessage";

type props = {
  sortingColumn?: Function;
  tableData: any;
  headerData: { class: string; title?: string; id?: string }[];
  actionIcon?: { title: string; to: string; icon: any }[];
  updateList?: Function;
  handleSorting: any;
  sortingOrder: string;
  sortByColumn: any;
  loading?: any;
  error?: any;
};

const ItemListTableBody: FC<props> = ({
  headerData,
  tableData,
  handleSorting,
  sortingOrder,
  sortByColumn,
  loading,
  error,
}) => {
  return (
    <KTCardBody className="py-sm-4 py-2 p-sm-6 p-3 ">
      <div className="table-responsive">
        <table
          id="kt_table_users"
          className="table align-middle table-row-dashed fs-6 gy-5 dataTable no-footer"
        >
          <thead>
            <tr className="text-start text-muted fw-bolder fs-7 gs-0">
              {headerData?.map((header: any, index: number) => (
                <th
                  key={index}
                  className={`${header.class}`}
                  // className={`${header.class}  ${
                  //   header.id !== "NULL"
                  //     ? `${
                  //         sortByColumn == header.id
                  //           ? `table-sort-${sortingOrder.toLowerCase()}`
                  //           : ""
                  //       }`
                  //     : ""
                  // } `}
                  style={header.style}
                >
                  <span
                    className={`${
                      header?.id !== "NULL" ? "cursor-pointer" : ""
                    }`}
                    id={`${header?.id}`}
                    onClick={header?.id !== "NULL" ? handleSorting : undefined}
                  >
                    {header?.title
                      ? header?.title
                      : tableData?.data?.properties
                      ? tableData?.data?.properties[header?.columnName]
                      : header?.column}
                    {header?.id != "NULL" && sortByColumn == header?.id && (
                      <span className="ms-2">
                        <i
                          id={`${header.id}`}
                          className={`fa-solid fa-chevron-${
                            sortingOrder == "Asc" ? "up" : "down"
                          }`}
                        />
                      </span>
                    )}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
          {loading && (
            <tr className="fs-3">
              <td
                colSpan={headerData.length}
                className="p-8 text-center  border-0"
              >
                <Loader />
              </td>
            </tr>
          )}
          {error && (
            <tr className="fs-3">
              <td colSpan={headerData.length} className="p-8 text-center">
                <ErrorMessage err={error} />
              </td>
            </tr>
          )}
          {!loading && !error && tableData?.success && (
            <>
              {(tableData?.data?.records === null ||
                tableData?.data?.records?.length === 0) && (
                <tr className="fs-3">
                  <td colSpan={headerData.length} className="p-8 text-center">
                    No Data Available
                  </td>
                </tr>
              )}
              {tableData?.data?.records?.map((item: any, index: number) => {
                return (
                  <tr key={index}>
                    {headerData?.map((header: any, dataIndex: number) => {
                      // if (header.customRender !== undefined) {
                      return (
                        <td
                          className="min-w-100px"
                          key={dataIndex}
                          style={header.style}
                        >
                          {header.customRender ? (
                            header.customRender(item, index)
                          ) : (
                            <div className="d-flex flex-column">
                              <div className="text-dark fw-bold mb-1 fs-6">
                             {item[header.columnName] || "-"}
                              </div>
                            </div>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </>
          )}
          </tbody>
        </table>
      </div>
    </KTCardBody>
  );
};

export default ItemListTableBody;
