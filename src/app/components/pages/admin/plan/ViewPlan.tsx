import "@src/_metronic/assets/sass/core/vendors/plugins/datatables/datatables.bundle.css";
import "@src/app/components/commomComponent/social/pagination/styles/pagination.scss";
import { TableHeader } from "@src/app/components/commomComponent/common/AnalyticsWrapper.tsx/HeaderWrapper/TableHeader";
import Loader from "@src/app/components/commomComponent/common/Loader";
import ItemListTable from "@src/app/components/commomComponent/social/listTable/ItemListTable";
import { useSearchObj } from "@src/app/hooks/useSearchObj";
import { useQuery } from "@tanstack/react-query";
import moment from "moment";
import { useEffect, useState } from "react";
import { Modal, Form } from "react-bootstrap";
import { useSearchParams } from "react-router-dom";
import { CanvasModal } from "../../bot/EditBot/EditBotMobileModal/CanvasModal";
import { PDFDownloadLink, PDFViewer } from "@react-pdf/renderer";
import InvoicePDF from "../../profile/components/Billing/InvoicePDF";
import { getAllSubscriptionPlans } from "@src/app/reducers/subscriptionPlans/subscriptionPlanAction";
import { connect } from "react-redux";
import {
  InvoiceDataInterface,
  getInvoice,
} from "@src/app/services/user/invoice";
import { CurrentPlanStatus, PaymentLog, PaymentLogHeader, PaymentStatus } from "@src/app/services/admin/paymentLogs";
import { PaymentTableRow } from "./../payment/PaymentTableRow";
import FilterDateRangePicker from "@src/app/components/commomComponent/common/AnalyticsWrapper.tsx/HeaderWrapper/DateRangePicker";
import { appsInfo } from "@src/app/helpers/globalVariables";
import { fetchPlanLogTable, exportPlanLogs } from "@src/app/services/admin/planLogs";
import ExportButton from "@src/app/components/commomComponent/common/AnalyticsWrapper.tsx/HeaderWrapper/ExportButton";
type Props = {
  spLoading: Boolean;
  spData: any;
  getSubscriptionPlan: Function;
  // sperror:
};

const ViewPlan = ({ spLoading, spData, getSubscriptionPlan }: Props) => {
  const [modalData, setModalData] = useState<InvoiceDataInterface | null>(null);
  const { searchObj, setSearchParams, searchParams } = useSearchObj();
  const Search = useSearchParams();

  const { isPending, error, data, isFetching, refetch } = useQuery({
    queryKey: ["plan_log"],
    queryFn: async () => fetchPlanLogTable(searchObj),
    refetchOnWindowFocus: false,
  });

  useEffect(() => {
    refetch();
  }, [Search[0]]);

  useEffect(() => {
    getSubscriptionPlan();
  }, []);
  const [InvoiceLoading, setInvoiceLoading] = useState(0);

  const getInvoiceData = (PlanId: number) => {
    if (PlanId) {
      setInvoiceLoading(PlanId);
      getInvoice(PlanId)
        .then((res) => setModalData(res.data?.data))
        .finally(() => setInvoiceLoading(0));
    }
  };
  if (isPending) {
    return <Loader fullScreen style={{ minHeight: "73vh" }} />;
  }
  let campaignTableHeader = [
    {
      class: "w-25",
      id: "companyName",
      columnName: "companyName",
      title: "Company Name",
      customRender: (data: PaymentLogHeader) => {
        return (
         <PaymentTableRow status={data.status} text={data.companyName}/>
        );
      },
    },
    {
      class: "w-25",
      id: "userName",
      columnName: "userName",
      title: "Phone Number",
      customRender: (data: PaymentLogHeader) => {
        return (
         <PaymentTableRow status={data.status} text={data.userName}/>
        );
      },
    },
    {
      class: "w-25",
      id: "subscriptionPlanName",
      columnName: "subscriptionPlanName",
      title: "Plan",
      customRender: (data: PaymentLogHeader) => {
        return (
         <PaymentTableRow status={data.status} text={data.subscriptionPlanName}/>
        );
      },
    },
    {
      class: "",
      id: "startDate",
      columnName: "startDate",
      title: "Start Date",
      customRender: (data: PaymentLogHeader) => {
        return (
          <PaymentTableRow status={data.status} text={data.startDate ? moment(data.startDate).format("DD-MM-yyy") : "-"}/>
        );
      },
    },
    {
      class: "",
      id: "endDate",
      columnName: "endDate",
      title: "End Date",
      customRender: (data: PaymentLogHeader) => {
        return (
          <PaymentTableRow status={data.status} text={data.endDate ? moment(data.endDate).format("DD-MM-yyy") : "-"}/>
        );
      },
    },
    {
      class: "w-25",
      id: "total",
      columnName: "total",
      title: "Amount",
      customRender: (data: PaymentLogHeader) => {
        return (
          <PaymentTableRow status={data.status} text={data.total !== undefined && data.total !== null ? Number(data.total).toFixed(2) : "-"} />
        );
      },
    },
    {
      class: "w-25",
      id: "NULL",
      columnName: "paymentDetails.invoiceNumber",
      title: "Invoice",
      customRender: (data: InvoiceDataInterface) => {
        return (
          <PaymentTableRow status={data.status} text={data.invoiceNumber || "-"}/>
        );
      },
    },
    {
      id: "invoiceDate",
      class: "min-w-100px",
      columnName: "invoiceDate",
      title: "Invoice Date",
      customRender: (data: InvoiceDataInterface) => {
        return (
          <PaymentTableRow status={data.status} text= {data.invoiceDate
            ? moment(data.invoiceDate).format("DD-MM-yyy")
            : "-"}/>
        );
      },
    },
    {
      id: "paymentDate",
      class: "min-w-100px",
      columnName: "paymentDate",
      title: "Payment Date",
      customRender: (data: InvoiceDataInterface) => {
        return (
          <PaymentTableRow status={data.status} text= {data.paymentDate
            ? moment(data.paymentDate).format("DD-MM-yyy")
            : "-"}/>
        );
      },
    },
    {
      id: "otherDetails",
      class: "min-w-200px",
      columnName: "otherDetails",
      title: "Other Details",
      customRender: (data: InvoiceDataInterface) => {
        return (
          <PaymentTableRow status={data.status} text={data.otherDetails || "-"} />
        );
      },
    },
    {
      id: "NULL",
      class: "min-w-90px",
      columnName: "status",
      title: "Status",
      customRender: (data: InvoiceDataInterface) => {
        return (
          <>
          {data.status == 'Paid' && (
            <span className="fs-7 badge badge-light-success">Paid</span>
          )}
          {data.status == 'Unpaid' && (
            <span className="fs-7 badge badge-light-danger">Unpaid</span>
          )}
           {data.status == 'Canceled' && (
            <span className="fs-7 badge badge-light-secondary text-dark">Canceled</span>
          )}
        </>
        );
      },
    },
    {
      class: "w-25",
      id: "NULL",
      columnName: "id",
      title: "Actions",
      customRender: (data: InvoiceDataInterface) => {
        return (
          <button
            type="button"
            className="btn btn-icon btn-bg-light btn-active-light-warning btn-sm me-1 no-drag"
            onClick={() => getInvoiceData(data.id)}
            title="View"
            disabled={InvoiceLoading === data.id}
          >
            {InvoiceLoading === data.id ? (
              <span
                className="spinner-border spinner-border-sm"
                role="status"
                aria-hidden="true"
              ></span>
            ) : (
              <svg
                width="64px"
                height="64px"
                viewBox="-6 -6 36.00 36.00"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <g id="SVGRepo_bgCarrier" strokeWidth="0">
                  <rect
                    x="-6"
                    y="-6"
                    width="36.00"
                    height="36.00"
                    rx="8.64"
                    fill="#f5f5f5"
                    strokeWidth="0"
                  ></rect>
                </g>
                <g
                  id="SVGRepo_tracerCarrier"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                ></g>
                <g id="SVGRepo_iconCarrier">
                  <path
                    opacity="0.5"
                    d="M2 12C2 13.6394 2.42496 14.1915 3.27489 15.2957C4.97196 17.5004 7.81811 20 12 20C16.1819 20 19.028 17.5004 20.7251 15.2957C21.575 14.1915 22 13.6394 22 12C22 10.3606 21.575 9.80853 20.7251 8.70433C19.028 6.49956 16.1819 4 12 4C7.81811 4 4.97196 6.49956 3.27489 8.70433C2.42496 9.80853 2 10.3606 2 12Z"
                    fill="#707070"
                  ></path>{" "}
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M8.25 12C8.25 9.92893 9.92893 8.25 12 8.25C14.0711 8.25 15.75 9.92893 15.75 12C15.75 14.0711 14.0711 15.75 12 15.75C9.92893 15.75 8.25 14.0711 8.25 12ZM9.75 12C9.75 10.7574 10.7574 9.75 12 9.75C13.2426 9.75 14.25 10.7574 14.25 12C14.25 13.2426 13.2426 14.25 12 14.25C10.7574 14.25 9.75 13.2426 9.75 12Z"
                    fill="#707070"
                  ></path>{" "}
                </g>
              </svg>
            )}
          </button>
        );
      },
      style: { textAlign: "left" },
    },
  ];

  return (
    <>
      <div className="d-flex gap-4 justify-content-between pb-4 align-items-center table-header-parent">
        <div className="d-flex justify-content-between align-items-center pb-0 title-wrapper w-100">
          <div className="card-title d-flex justify-content-left align-items-center head-3">
            <div className="d-flex py-4">
              <span
                className="head4"
                style={{
                  display: "-webkit-box",
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: "vertical",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
              >
                Plan Logs
              </span>
            </div>
          </div>
        </div>
      </div>
      <div className="card">
          <div className="d-flex justify-content-start flex-wrap">
            <TableHeader
              rangePicker={true}
              placeHolder={"Start Date Range"}
              type={"startPlan"}
              dateVariant="light"
            />
            
            <div className="d-flex align-items-center ms-xl-n1 m-3">
            <FilterDateRangePicker
                rangeWithTime={false} placeHolder={"End Date Range"} type={"endPlan"} variant="light" />
            </div>
            <div className="d-flex align-items-center m-3">
            <FilterDateRangePicker
                rangeWithTime={false} placeHolder={"Invoice Date Range"} type={"invoice"} variant="light" />
            </div>
            <div className="d-flex align-items-center m-3 ">
            <FilterDateRangePicker
                rangeWithTime={false} placeHolder={"Payment Date Range"} type={"payment"} variant="light" />
            </div>
            <div className="d-flex align-items-center m-3">
              {spLoading ? (
                <Loader width={40} />
              ) : (
                <Form.Select
                  aria-label="Choose Status"
                  className="form-select form-select-solid"
                  value={searchObj.status || ""}
                  onChange={(e) => {
                    if (e.target.value !== "") {
                      setSearchParams({
                        ...searchObj,
                        PageNumber: "1",
                        status: e.target.value,
                      });
                    } else {
                      const { status, ...rest } = searchObj;
                      setSearchParams(rest);
                    }
                  }}
                >
                  <option value={""}>Select Status</option>
                  {PaymentStatus.map((x: any, i: number) => {
                    return (
                      <option value={x.id} key={i}>
                        {x.name}
                      </option>
                    );
                  })}
                </Form.Select>
              )}
            </div>
            <div className="d-flex align-items-center position-relative my-1 ps-lg-6 ps-xl-6 ps-3">
              {spLoading ? (
                <Loader width={40} />
              ) : (
                <Form.Select
                  aria-label="Choose Status"
                  className="form-select form-select-solid"
                  value={searchObj.Plan || ""}
                  onChange={(e) => {
                    if (e.target.value !== "") {
                      setSearchParams({
                        ...searchObj,
                        PageNumber: "1",
                        Plan: e.target.value,
                      });
                    } else {
                      const { Plan, ...rest } = searchObj;
                      setSearchParams(rest);
                    }
                  }}
                >
                  <option value={""}>Select Plan</option>
                  {spData?.data?.map((x: any, i: number) => {
                    return (
                      <option value={x.id} key={i}>
                        {x.name}
                      </option>
                    );
                  })}
                </Form.Select>
              )}
            </div>
            <div className="d-flex align-items-center position-relative my-1 ps-lg-6 ps-xl-6 ps-3">
              {!CurrentPlanStatus ? (
                <Loader width={40} />
              ) : (
                <Form.Select
                  aria-label="Choose Plan Activity"
                  className="form-select form-select-solid"
                  value={searchObj.PlanStatus || ""}
                  onChange={(e) => {
                    if (e.target.value !== "") {
                      setSearchParams({
                        ...searchObj,
                        PageNumber: "1",
                        PlanStatus: e.target.value,
                      });
                    } else {
                      const { PlanStatus, ...rest } = searchObj;
                      setSearchParams(rest);
                    }
                  }}
                >
                  <option value={""}>Select Plan Activity</option>
                  {CurrentPlanStatus.map((x: any, i: number) => {
                    return (
                      <option value={x.id} key={i}>
                        {x.name}
                      </option>
                    );
                  })}
                </Form.Select>
              )}
            </div>
            <div className="d-flex align-items-center position-relative my-1 ps-lg-6 ps-xl-6 ps-3">
              {!appsInfo ? (
                <Loader width={40} />
              ) : (
                <Form.Select
                  aria-label="Choose App"
                  className="form-select form-select-solid"
                  value={searchObj.App || ""}
                  onChange={(e) => {
                    if (e.target.value !== "") {
                      setSearchParams({
                        ...searchObj,
                        PageNumber: "1",
                        App: e.target.value,
                      });
                    } else {
                      const { App, ...rest } = searchObj;
                      setSearchParams(rest);
                    }
                  }}
                >
                  <option value={""}>Select App</option>
                  {appsInfo?.map((x: any, i: number) => {
                    return (
                      <option value={x.name} key={i}>
                        {x.name}
                      </option>
                    );
                  })}
                </Form.Select>
              )}
            </div>
            <div className="d-flex align-items-center position-relative my-1 ps-lg-6 ps-xl-6 ps-3">
              <ExportButton
                exportToExcel={() => exportPlanLogs(searchObj)}
                sheetName="Plan_Logs"
              />
            </div>
          </div>
          <ItemListTable
            headerData={campaignTableHeader}
            tableData={data}
            loading={isFetching}
            className={""}
            actionIcon={[]}
            title={""}
            updateItem={() => {}}
            getListData={() => {}}
            addItem={""}
          />
        </div>
      <CanvasModal
        cancelFun={() => setModalData(null)}
        cancelBtn="Close"
        show={modalData !== null}
        onHide={() => setModalData(null)}
        isButtons={false}
        scrollable={true}
        dialogClassName="modal-xl"
      >
        <Modal.Header closeButton>
          <Modal.Title>
            <div className="modal-title h4">
              {modalData && `${modalData?.brandInformation.companyName}`}
            </div>
            <div
              className="position-absolute"
              style={{ top: "16px", right: "50px" }}
            >
              {modalData && (
                <PDFDownloadLink
                  document={<InvoicePDF data={modalData} />}
                  fileName={`${modalData?.invoiceNumber || "Invoice"}.pdf`}
                >
                  {({ blob, url, loading, error }) => {
                    return (
                      <span
                        className="btn btn-light-success btn-sm"
                        title="Download"
                      >
                        Download invoice
                      </span>
                    );
                  }}
                </PDFDownloadLink>
              )}
            </div>
          </Modal.Title>
        </Modal.Header>
        {modalData !== null && (
          <PDFViewer showToolbar={false} height={900} style={{ width: "100%" }}>
            <InvoicePDF data={modalData} />
          </PDFViewer>
        )}
      </CanvasModal>
    </>
  );
};

const mapStateToProps = (state: any) => {
  return {
    spLoading: state.subscriptionPlanReducer.loading,
    spData: state.subscriptionPlanReducer.plans,
    sperror: state.subscriptionPlanReducer.error,
  };
};

const mapDispatchToProps = (dispatch: any) => {
  return {
    getSubscriptionPlan: () => dispatch(getAllSubscriptionPlans()),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(ViewPlan);
