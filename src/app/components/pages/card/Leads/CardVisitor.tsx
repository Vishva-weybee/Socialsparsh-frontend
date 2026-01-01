import { KTCard } from "@src/_metronic/helpers";
import { TableHeader } from "@src/app/components/commomComponent/common/AnalyticsWrapper.tsx/HeaderWrapper/TableHeader";
import { Title } from "@src/app/components/commomComponent/common/Title";
import FixedHeader from "@src/app/components/commomComponent/common/FixedHeader";
import { CARD_LISTING, MANAGE_CARD } from "@src/app/helpers/RoutesConstant";
import {
  adminRelativePath,
  cardRelativePath,
} from "@src/app/helpers/relativePath";
import Loader from "@src/app/components/commomComponent/common/Loader";
import ItemListTableBody from "@src/app/components/commomComponent/social/listTable/ItemListTableBody";
import Pagination from "@src/app/components/commomComponent/common/Pagination";
import { useParams } from "react-router";
import { useAppDispatch } from "@src/app/hooks/hook";
import { storeInterface } from "@src/app/modals/storeInterface";
import { useSelector } from "react-redux";
import { useSearchObj } from "@src/app/hooks/useSearchObj";
import { useEffect } from "react";
import { getCardVisitorAction } from "@src/app/reducers/cardReducers/cardAction";
import moment from "moment";
import { CARD_VISITORS_PER_PAGE } from "@src/app/helpers/GlobalConstants";
import { exportCampaignVisitors } from "@src/app/reducers/campaignReducers/campaignService";
import { exportCardVisitors } from "@src/app/reducers/cardReducers/AddCardData/addCardDataService";

type Props = {};

function CardVisitor({ }: Props) {
  const dispatch = useAppDispatch();
  const { cardVisitorLoading, cardVisitorData, cardVisitorError } = useSelector(
    (state: storeInterface) => state.cardVisitorReducer
  );
  const { searchObj, setSearchParams, searchParams } = useSearchObj();
  const { cardId } = useParams();
  const isAdmin = localStorage.getItem("role") === "Admin";

  // Define default values for searchObj
  const defaultSearchObj = {
    PageNumber: "1",
    SortColumn: "createdDate",
    SortType: "Desc",
    // Add any other default values you need here
  };

  useEffect(() => {
    // Initialize search parameters with default values if not already set
    if (!searchParams.get("SortColumn")) {
      const updatedSearchParams = {
        ...defaultSearchObj,
        ...Object.fromEntries([...searchParams]), // Merge existing searchParams with default values
      };

      // Set search parameters only once to avoid multiple API calls
      setSearchParams(updatedSearchParams);
    } else {
      // Only dispatch the action if searchParams are already set
      dispatch(getCardVisitorAction(String(cardId), Object.fromEntries([...searchParams])));
    }
  }, [searchParams]);

  const handleSorting = async (e: React.MouseEvent<HTMLSpanElement>) => {
    if ((e.target as HTMLSpanElement).id !== "NULL") {
      {
        let orderby = searchParams.get("SortType") || "Asc";
        setSearchParams({
          ...searchObj,
          PageNumber: "1",
          SortColumn: (e.target as HTMLSpanElement).id,
          SortType: orderby === "Asc" ? "Desc" : "Asc",
        });
      }
    }
  };

  let cardTableHeader = [
    {
      class: "w-20",
      id: "ip",
      columnName: "ip",
      title: "IP Address",
    },
    {
      class: "w-20",
      id: "NULL",
      columnName: "browser",
      title: "Browser",
      style: { minWidth: 100 },
    },
    {
      class: "w-20",
      id: "NULL",
      columnName: "operatingSystem",
      title: "Operating System",
      style: { minWidth: 100 },
    },
    {
      class: "w-10",
      id: "type",
      columnName: "type",
      title: "Source",
      style: { minWidth: 100 },
    },
    {
      class: "w-30",
      id: "createdDate",
      columnName: "createdDate",
      title: "Date",
      style: { minWidth: 200, textAlign: "right" },
    },
  ];
  return (
    <>
      <div className="app-container container-xxl pt-3 pt-lg-0">
        <FixedHeader>
          <Title
            titleName={`Card Visitors`}
            path={
              isAdmin
                ? adminRelativePath(MANAGE_CARD)
                : cardRelativePath(CARD_LISTING)
            }
          />
        </FixedHeader>

        <KTCard>
          <TableHeader
            exportToExcel={() => exportCardVisitors(cardId, searchObj)}
            sheetName={"Card Visitors"}
            rangePicker
          />
          {cardVisitorLoading ? (
            <Loader />
          ) : (
            <>
              {cardVisitorData?.data?.records?.length > 0 ? (
                <>
                  <ItemListTableBody
                    headerData={cardTableHeader}
                    tableData={{
                      ...cardVisitorData,
                      data: {
                        ...cardVisitorData.data,
                        records: cardVisitorData.data.records.map(
                          (dat: any) => {
                            return {
                              ...dat,
                              createdDate: moment(dat.createdDate).format(
                                "DD-MM-YYYY hh:mm A"
                              ),
                            };
                          }
                        ),
                      },
                    }}
                    handleSorting={handleSorting}
                    sortingOrder={searchParams.get("SortType") || "Asc"}
                    sortByColumn={searchParams.get("SortColumn")}
                    error={cardVisitorError}
                    loading={cardVisitorLoading}
                  />

                  <Pagination
                    total_Record_Count={
                      cardVisitorData?.data?.total_Record_Count
                    }
                    itemsPerPage={CARD_VISITORS_PER_PAGE}
                    details={cardVisitorData?.data}
                    parentClassName=" "
                    handlePagination={() => { }}
                  />
                </>
              ) : (
                <div className="text-gray-600 fw-bold fs-3 p-8 text-center">
                  No Data Available
                </div>
              )}
            </>
          )}
        </KTCard>
      </div>
    </>
  );
}

export default CardVisitor;
