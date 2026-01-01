import FixedHeader from "../../commomComponent/common/FixedHeader";
import { Title } from "../../commomComponent/common/Title";
import {
  adminRelativePath,
  campaignRelativePath,
} from "@src/app/helpers/relativePath";
import { KTCard } from "@src/_metronic/helpers";
import { TableHeader } from "../../commomComponent/common/AnalyticsWrapper.tsx/HeaderWrapper/TableHeader";
import Loader from "../../commomComponent/common/Loader";
import ItemListTableBody from "../../commomComponent/social/listTable/ItemListTableBody";
import Pagination from "../../commomComponent/common/Pagination";
import { CAMPAIGN_VISITORS_PER_PAGE } from "@src/app/helpers/GlobalConstants";
import { useSearchObj } from "@src/app/hooks/useSearchObj";
import { useEffect } from "react";
// import { campaignTableHeader } from "@src/app/helpers/variables/campaign/campaignVariables";
import { useAppDispatch } from "@src/app/hooks/hook";
import { useSelector } from "react-redux";
import { getCampaignVisitorAction } from "@src/app/reducers/campaignReducers/campaignAction";
import { storeInterface } from "@src/app/modals/storeInterface";
import { exportCampaignVisitors } from "@src/app/reducers/campaignReducers/campaignService";
import { useParams } from "react-router";
import {
  CAMPAIGN_LISTING,
  MANAGE_CAMPAIGN,
} from "@src/app/helpers/RoutesConstant";
import moment from "moment";
import parser from "ua-parser-js";

export const CampaignVisitors = () => {
  const dispatch = useAppDispatch();
  const { campVisitorLoading, campVisitorData, campVisitorError } = useSelector(
    (state: storeInterface) => state.campaignReducer
  );
  const { searchObj, setSearchParams, searchParams } = useSearchObj();
  const params = useParams();
  const isAdmin = localStorage.getItem("role") === "Admin";

  useEffect(() => {
    // Check if the SortColumn parameter is missing
    if (!searchParams.get("SortColumn")) {
      // Set the search parameters with default values if they are not already set
      setSearchParams({
        ...searchObj,
        PageNumber: "1",
        SortColumn: "createdDate",
        SortType: "Desc",
      });
    } else {
      // Only dispatch the action if searchParams are already set
      dispatch(getCampaignVisitorAction(String(params.campId), searchObj));
    }
  }, [searchParams, searchObj, params.campId]);
  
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

  let campaignTableHeader = [
    {
      class: "w-25",
      id: "ip",
      columnName: "ip",
      title: "IP Address",
    },
    {
      class: "w-25",
      id: "userAgent",
      columnName: "userAgent",
      title: "Browser",
      customRender: (data: any) => {
        const parsed = parser(data.userAgent);
        return data.userAgent ? (
          <div className="d-flex flex-column">
            <div className="text-dark fw-bold mb-1 fs-6">{`${parsed.browser.name}`}</div>
          </div>
        ) : (
          "-"
        );
      },
      style: { minWidth: 100 },
    },
    {
      class: "w-25",
      id: "userAgent",
      columnName: "userAgent",
      title: "Operating System",
      customRender: (data: any) => {
        const parsed = parser(data.userAgent);
        return data.userAgent ? (
          <div className="d-flex flex-column">
            <div className="text-dark fw-bold mb-1 fs-6">{`${parsed.os.name}`}</div>
          </div>
        ) : (
          "-"
        );
      },
      style: { minWidth: 100 },
    },
    {
      class: "w-25",
      id: "createdDate",
      columnName: "createdDate",
      title: "Date",
      style: { minWidth: 200, textAlign: "right" },
    },
  ];
  if (campVisitorData?.data?.records.length > 0) {
    if (campVisitorData?.data?.properties.txt3 !== null) {
      campaignTableHeader = [
        {
          class: "w-25",
          id: "txt3",
          columnName: "txt3",
          title: campVisitorData?.data?.properties.txt3,
        },
        ...campaignTableHeader,
      ];
    }
    if (campVisitorData?.data?.properties.txt2 !== null) {
      campaignTableHeader = [
        {
          class: "w-25",
          id: "txt2",
          columnName: "txt2",
          title: campVisitorData?.data?.properties.txt2,
        },
        ...campaignTableHeader,
      ];
    }
    if (campVisitorData?.data?.properties.txt1 !== null) {
      campaignTableHeader = [
        {
          class: "w-25",
          id: "txt1",
          columnName: "txt1",
          title: campVisitorData?.data?.properties.txt1,
        },
        ...campaignTableHeader,
      ];
    }
  }

  return (
    <div
      id="kt_app_content_container"
      className="app-container container-xxl pt-3 pt-lg-0"
    >
      <FixedHeader>
        <Title
          titleName="Campaign Visitors"
          breadcrumbClass="d-none"
          path={
            isAdmin
              ? adminRelativePath(MANAGE_CAMPAIGN)
              : campaignRelativePath(CAMPAIGN_LISTING)
          }
        />
      </FixedHeader>
      <KTCard>
        <TableHeader
          sheetName={"Campaign_Visitors"}
          rangePicker
          exportToExcel={() => exportCampaignVisitors(params.campId, searchObj)}
          rangeWithTime
        />

        {campVisitorLoading ? (
          <Loader />
        ) : (
          <>
            {campVisitorData?.data?.records?.length > 0 ? (
              <>
                <ItemListTableBody
                  headerData={campaignTableHeader}
                  tableData={{
                    ...campVisitorData,
                    data: {
                      ...campVisitorData.data,
                      records: campVisitorData.data.records.map((dat: any) => {
                        return {
                          ...dat,
                          createdDate: moment(dat.createdDate).format(
                            "DD-MM-YYYY hh:mm A"
                          ),
                        };
                      }),
                    },
                  }}
                  handleSorting={handleSorting}
                  sortingOrder={searchParams.get("SortType") || "Asc"}
                  sortByColumn={searchParams.get("SortColumn")}
                  error={campVisitorError}
                  loading={campVisitorLoading}
                />

                <Pagination
                  total_Record_Count={campVisitorData?.data?.total_Record_Count}
                  itemsPerPage={CAMPAIGN_VISITORS_PER_PAGE}
                  details={campVisitorData?.data}
                  parentClassName=" "
                  handlePagination={() => {}}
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
  );
};
