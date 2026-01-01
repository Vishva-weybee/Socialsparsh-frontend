import "@src/_metronic/assets/sass/core/vendors/plugins/datatables/datatables.bundle.css";
import "@src/app/components/commomComponent/social/pagination/styles/pagination.scss";
import { TableHeader } from "@src/app/components/commomComponent/common/AnalyticsWrapper.tsx/HeaderWrapper/TableHeader";
import Loader from "@src/app/components/commomComponent/common/Loader";
import ItemListTable from "@src/app/components/commomComponent/social/listTable/ItemListTable";
import { useSearchObj } from "@src/app/hooks/useSearchObj";
import { useQuery } from "@tanstack/react-query";
import moment from "moment";
import { useEffect, useState } from "react";
import { Modal } from "react-bootstrap";
import { useSearchParams } from "react-router-dom";
import { CanvasModal } from "../../bot/EditBot/EditBotMobileModal/CanvasModal";
import { PDFDownloadLink, PDFViewer } from "@react-pdf/renderer";
import InvoicePDF from "../../profile/components/Billing/InvoicePDF";
import { fetchWebLogTable, updateWebsiteStatus } from "@src/app/services/admin/webLogs";
import isEmpty from "../helper";
import TableActions from "@src/app/components/commomComponent/social/listTable/TableActions";
import { toast } from "react-toastify";
type Props = {};

const ViewWeb = (props: Props) => {
  const [modalData, setModalData] = useState<any | null>(null);
  const { searchObj } = useSearchObj();
  const Search = useSearchParams();

  const { isPending, error, data, isFetching, refetch } = useQuery({
    queryKey: ["website_log"],
    queryFn: async () => fetchWebLogTable(searchObj),
    refetchOnWindowFocus: false,
  });

  const handleStatusToggle = async (data: any) => {
    try {
      await updateWebsiteStatus(data);
      refetch();
    } catch (error) {
      toast.error("Failed to update status");
    }
  };

  useEffect(() => {
    if(!isEmpty(searchObj)){
      refetch();
    }
  }, [Search[0]]);

  if (isPending) {
    return <Loader fullScreen style={{ minHeight: "73vh" }} />;
  }
  let campaignTableHeader = [
    {
      class: "w-20",
      id: "userName",
      columnName: "userName",
      title: "Phone Number",
    },
    {
      class: "w-20",
      id: "companyName",
      columnName: "companyName",
      title: "Company Name",
    },
    {
      class: "w-20",
      id: "domain",
      columnName: "domain",
      title: "Domain",
    },
    {
      class: "w-20",
      id: "isUserDomain",
      columnName: "isUserDomain",
      title: "FTP/CNAME",
      customRender: (data: any) => {
        return (
          <div className="d-flex flex-column">
            {data.isUserDomain !== null
              ? data.isUserDomain === true
                ? "FTP"
                : "CNAME"
              : "-"}
          </div>
        );
      },
    },
    {
      class: "w-8",
      id: "isHosted",
      columnName: "isHosted",
      title: "Host Status",
      customRender: (data: any) => {
        return (
          <>
            {data.isHosted !== null
              ? data.isHosted === true
              ?  <span className="fs-7 badge badge-light-success">Live</span>
                :  <span className="fs-7 badge badge-light-warning">Pending</span>
              : "-"}
          </>
        );
      }
    },
    {
      class: "w-8",
      id: "isActiveSubscription",
      columnName: "isActiveSubscription",
      title: "Active Subscription",
      customRender: (data: any) => {
        return (
          <>
            {data.isActiveSubscription !== null
              ? data.isActiveSubscription === true
              ?  <span className="fs-7 badge badge-light-success">Yes</span>
                :  <span className="fs-7 badge badge-light-danger">No</span>
              : "-"}
          </>
        );
      }
    },
    {
      class: "w-4",
      title: "Action",
      userName: "NULL",
      columnName: "userName",
      style: { textAlign: "right" },
      customRender: (data: any, index: number) => {
        return (
          <div className="d-flex gap-2 justify-content-end">
            <TableActions
              data={data}
              key={index}
              onStatusChange={() => handleStatusToggle(data)}
              statusKey="isHosted"
            />
          </div>
        );
      },
    },
  ];
  return (
    <div>
      <div className="card">
          <div className="d-flex justify-content-between align-items-center">
            <div className={`head4 ps-8 `}>{"Websites"}</div>
            <TableHeader rangePicker={false} />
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
              {modalData &&
                `${modalData?.companyName} - ${modalData?.userName}`}
            </div>
            <div
              className="position-absolute"
              style={{ top: "16px", right: "50px" }}
            >
              {modalData?.paymentDetails && (
                <PDFDownloadLink
                  document={<InvoicePDF data={modalData} />}
                  fileName={`${
                    modalData?.paymentDetails.invoiceNumber || "Invoice"
                  }.pdf`}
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
    </div>
  );
};

export default ViewWeb;
