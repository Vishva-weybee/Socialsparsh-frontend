import { connect } from "react-redux";
import { getSubscribersAction } from "../../../../reducers/cmsReducers/analytics/analyticsAction";
import { useEffect, useMemo } from "react";
import Loader from "../../common/Loader";
import {
  getSearchParameter,
  searchparam,
} from "../../../../helpers/helperFunction";
import { Title } from "../../common/Title";
import { KTCard } from "@src/_metronic/helpers";
import { TableHeader } from "../../common/AnalyticsWrapper.tsx/HeaderWrapper/TableHeader";
import { useSearchParams } from "react-router-dom";
import { exportWebSubscribers } from "@src/app/reducers/cmsReducers/analytics/analyticsService";
import ItemListTableBody from "../../social/listTable/ItemListTableBody";
import { CMS_ANALYTICS } from "@src/app/helpers/RoutesConstant";
import { cmsRelativePath } from "@src/app/helpers/relativePath";
import { subscriberTableHeader } from "@src/app/helpers/variables/web/webVariable";
import FixedHeader from "../../common/FixedHeader";
import Pagination from "../../common/Pagination";
import { ANALYTICS_PER_PAGE } from "@src/app/helpers/GlobalConstants";
import { useSearchObj } from "@src/app/hooks/useSearchObj";

export interface props {
  getNewsletterSubscribers: Function;
  subscribers: any;
}

const Subcribers = ({ getNewsletterSubscribers, subscribers }: props) => {
  const { searchObj, setSearchParams, searchParams } = useSearchObj();

  useEffect(() => {
    // Check if the SortColumn parameter is missing
    if (!searchParams.get("SortColumn")) {
      // Set the search parameters with default values if they are not already set
      setSearchParams({
        ...searchObj,
        PageNumber: "1",
        SortColumn: "date",
        SortType: "Desc",
      });
    } else {
      // Only call the API if searchParams are already set
      getNewsletterSubscribers(searchObj);
    }
  }, [searchParams, searchObj]);
  

  const handleSorting = async (e: any) => {
    if (e.target.id !== "NULL") {
      {
        let orderby = searchParams.get("SortType") || "Asc";
        setSearchParams({
          ...searchObj,
          PageNumber: "1",
          SortColumn: e.target.id,
          SortType: orderby === "Asc" ? "Desc" : "Asc",
        });
      }
    }
  };

  return (
    <div
      id="kt_app_content_container"
      className="app-container container-xxl pt-3 pt-lg-0"
    >
      <FixedHeader>
        <Title
          titleName="Newsletter Subscribers"
          breadcrumbClass="d-none"
          path={`${cmsRelativePath(CMS_ANALYTICS)}`}
        />
      </FixedHeader>
      <KTCard>
        <TableHeader
          exportToExcel={() => exportWebSubscribers(searchObj)}
          sheetName={"Newsletter_Subscribers"}
          rangePicker
        />

        {subscribers.loading ? (
          <Loader />
        ) : (
          <>
            {subscribers?.data?.records?.length > 0 ? (
              <>
                <ItemListTableBody
                  headerData={subscriberTableHeader}
                  tableData={subscribers}
                  handleSorting={handleSorting}
                  sortingOrder={searchParams.get("SortType") || "Asc"}
                  sortByColumn={searchParams.get("SortColumn")}
                  error={subscribers.error}
                  loading={subscribers.loading}
                />

                <Pagination
                  total_Record_Count={subscribers?.data?.total_Record_Count}
                  itemsPerPage={ANALYTICS_PER_PAGE}
                  details={subscribers?.data}
                  parentClassName=" "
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

const mapStateToProps = (state: any) => {
  return {
    subscribers: state.getSubscribersReducer,
  };
};

const mapDispatchToProps = (dispatch: any) => {
  return {
    getNewsletterSubscribers: (searchObj: searchparam) =>
      dispatch(getSubscribersAction(searchObj)),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(Subcribers);
