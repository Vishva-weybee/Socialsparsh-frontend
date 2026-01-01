import { connect } from "react-redux";
import { getFormResponseAction } from "../../../../reducers/cmsReducers/analytics/analyticsAction";
import { useEffect, useState } from "react";
import Loader from "../../common/Loader";
import {
  filterDataOnId,
  searchparam,
} from "../../../../helpers/helperFunction";
import { Title } from "../../common/Title";
import { KTCard, KTSVG } from "@src/_metronic/helpers";
import { TableHeader } from "../../common/AnalyticsWrapper.tsx/HeaderWrapper/TableHeader";
import { exportWebContact } from "@src/app/reducers/cmsReducers/analytics/analyticsService";
import ItemListTableBody from "../../social/listTable/ItemListTableBody";
import { CMS_ANALYTICS } from "@src/app/helpers/RoutesConstant";
import { cmsRelativePath } from "@src/app/helpers/relativePath";

import { CanvasModal } from "@src/app/components/pages/bot/EditBot/EditBotMobileModal/CanvasModal";
import { Modal } from "react-bootstrap";
import FixedHeader from "../../common/FixedHeader";
import Pagination from "../../common/Pagination";
import { ANALYTICS_PER_PAGE } from "@src/app/helpers/GlobalConstants";
import { useSearchObj } from "@src/app/hooks/useSearchObj";

export interface props {
  getFormResponse: Function;
  formResponse: any;
}
const ContactFormRes = ({ getFormResponse, formResponse }: props) => {
  const [showModal, setShowModal] = useState(false);
  const [details, setDetails] = useState<any>();
  const { searchObj, setSearchParams, searchParams } = useSearchObj();

  useEffect(() => {
    // Initialize search parameters with default values if not already set
    if (!searchParams.get("SortColumn")) {
      setSearchParams({
        ...searchObj,
        PageNumber: "1",
        SortColumn: "date",
        SortType: "Desc",
      });
    } else {
      // Only call the API if searchParams are already set
      getFormResponse(searchObj);
    }
  }, [searchParams, searchObj]);
  
  
  const contactTableHeader = [
    {
      class: "w-25",
      title: "Name",
      id: "name",
      columnName: "name",
      customRender: (data: any) => {
        return (
          <div
            className="d-flex flex-column cursor-pointer"
            onClick={() => {
              setShowModal(true);
              setDetails(filterDataOnId(data.id, formResponse?.data?.records));
            }}
          >
            <div className=" fw-bold mb-1 fs-6 text-primary">{data.name}</div>
          </div>
        );
      },
    },
    {
      class: "w-25",
      title: "Email",
      id: "email",
      columnName: "emailAddress",
    },
    {
      class: "w-20",
      title: "Mobile No",
      id: "NULL",
      columnName: "phoneNumber",
    },
    {
      class: "w-20",
      title: "Date",
      id: "date",
      columnName: "date",
    },
    {
      class: "w-10",
      title: "",
      id: "NULL",
      columnName: "id",
      style: { textAlign: "right" },
      customRender: (data: any) => {
        return (
          <>
            <button
              className="btn btn-sm btn-icon btn-bg-light btn-active-color-primary"
              onClick={() => {
                setShowModal(true);
                setDetails(
                  filterDataOnId(data.id, formResponse?.data?.records)
                );
              }}
            >
              <KTSVG
                path="/media/icons/duotune/arrows/arr064.svg"
                className="svg-icon-2"
              />
            </button>
          </>
        );
      },
    },
  ];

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
    <>
      <div
        id="kt_app_content_container"
        className="app-container container-xxl pt-3 pt-lg-0"
      >
        <FixedHeader>
          <Title
            titleName="Contact Form Response"
            breadcrumbClass="d-none"
            path={`${cmsRelativePath(CMS_ANALYTICS)}`}
          />
        </FixedHeader>
        <KTCard>
          <TableHeader
            exportToExcel={() => exportWebContact(searchObj)}
            sheetName={"Contact_Response"}
            rangePicker
          />
          {formResponse.loading ? (
            <Loader />
          ) : (
            <>
              {formResponse?.data?.records?.length > 0 ? (
                <>
                  <ItemListTableBody
                    headerData={contactTableHeader}
                    tableData={formResponse}
                    handleSorting={handleSorting}
                    sortingOrder={searchParams.get("SortType") || "Asc"}
                    sortByColumn={searchParams.get("SortColumn")}
                    error={formResponse.error}
                    loading={formResponse.loading}
                  />

                  <Pagination
                    total_Record_Count={formResponse?.data?.total_Record_Count}
                    itemsPerPage={ANALYTICS_PER_PAGE}
                    details={formResponse?.data}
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
      <CanvasModal
        show={showModal}
        onHide={() => {
          setShowModal(false);
        }}
        isButtons={false}
      >
        <Modal.Header closeButton>
          <Modal.Title>
            Details
          </Modal.Title>
        </Modal.Header>
        <Modal.Body className="">
          <div className="row mb-6">
            <label className="col-lg-4 fw-semibold text-muted">Name</label>
            <div className="col-lg-8">
              <span className="fw-bold fs-6 text-gray-800">
                {details?.name}
              </span>
            </div>
          </div>
          <div className="row mb-6">
            <label className="col-lg-4 fw-semibold text-muted">Date</label>
            <div className="col-lg-8">
              <span className="fw-bold fs-6 text-gray-800">
                {details?.date}
              </span>
            </div>
          </div>
          <div className="row mb-6">
            <label className="col-lg-4 fw-semibold text-muted">Email</label>
            <div className="col-lg-8">
              <span className="fw-bold fs-6 text-gray-800">
                {details?.emailAddress}
              </span>
            </div>
          </div>
          <div className="row mb-6">
            <label className="col-lg-4 fw-semibold text-muted">
              Mobile Number
            </label>
            <div className="col-lg-8">
              <span className="fw-bold fs-6 text-gray-800">
                {details?.phoneNumber}
              </span>
            </div>
          </div>
          <div className="row">
            <label className="col-lg-4 fw-semibold text-muted">Message</label>
            <div className="col-lg-8">
              <span className="fw-bold fs-6 text-gray-800">
                {details?.message}
              </span>
            </div>
          </div>
        </Modal.Body>
      </CanvasModal>
    </>
  );
};

const mapStateToProps = (state: any) => {
  return { formResponse: state.getFormResponseReducer };
};

const mapDispatchToProps = (dispatch: any) => {
  return {
    getFormResponse: (searchObj: searchparam) =>
      dispatch(getFormResponseAction(searchObj)),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(ContactFormRes);
