import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchBillList, convertToInvoiceApi } from "../core/_requests";
import { useSearchObj } from "@src/app/hooks/useSearchObj";
import ItemListTable from "@src/app/components/commomComponent/social/listTable/ItemListTable";
import { Title } from "@src/app/components/commomComponent/common/Title";
import { showToastMessageSuccess } from "@src/app/helpers/helperFunction";
import moment from "moment";
import AddInvoiceModal from "../invoice/AddInvoiceModal";
import { PDFDownloadLink } from "@react-pdf/renderer";
import CRMInvoicePDF from "./CRMInvoicePDF";
import { useAppSelector } from "@src/app/hooks/hook"; // To get seller profile info

const InvoiceActions = ({ item, brandInfo, handleConvert }: any) => {
  return (
    <div className="d-flex justify-content-end gap-2">
      {/* 1. Convert Button (Visible only for Estimates) */}
      {!item.isInvoice && (
        <button
          className="btn btn-icon btn-bg-light btn-active-color-info btn-sm"
          title="Convert to Invoice"
          onClick={() => handleConvert(item.id)}
        >
          <i className="fa-solid fa-magic-wand-sparkles fs-3"></i>
        </button>
      )}

      {/* 2. PDF Download Button */}
      {/* <PDFDownloadLink
        document={<CRMInvoicePDF data={item} brandInfo={brandInfo} />}
        fileName={`${item.isInvoice ? "Invoice" : "Estimate"}_${
          item.invoiceNoFormatted || item.id
        }.pdf`}
      >
        {({ loading } : any) => (
          <button
            className="btn btn-icon btn-bg-light btn-active-color-primary btn-sm"
            title="Download PDF"
          >
            {loading ? (
              <span className="spinner-border spinner-border-sm"></span>
            ) : (
              <i className="fa-solid fa-file-pdf fs-3"></i>
            )}
          </button>
        ) as any}
      </PDFDownloadLink> */}
      <PDFDownloadLink
        document={<CRMInvoicePDF data={item} brandInfo={brandInfo} />}
        fileName={`${item.isInvoice ? "Invoice" : "Estimate"}_${
          item.invoiceNoFormatted || item.id
        }.pdf`}
      >
        <button
          className="btn btn-icon btn-bg-light btn-active-color-primary btn-sm"
          title="Download PDF"
        >
          <i className="fa-solid fa-file-pdf fs-3"></i>
        </button>
      </PDFDownloadLink>

      {/* 3. WhatsApp Button */}
      {/* <button
        className="btn btn-icon btn-bg-light btn-active-color-success btn-sm"
        title="WhatsApp"
      >
        <i className="fa-brands fa-whatsapp fs-3"></i>
      </button> */}
    </div>
  );
};

const InvoiceList = () => {
  const { searchObj, setSearchParams } = useSearchObj();
  const [showModal, setShowModal] = useState(false);
  const [createMode, setCreateMode] = useState<"standalone" | "inquiry">(
    "standalone"
  );

  const brandInfo = useAppSelector(
    (state) => state.loginDetailsReducer.data?.brandInfo
  );

  const { data, isLoading, refetch } = useQuery({
    queryKey: ["crm-bills", searchObj],
    queryFn: () => fetchBillList(searchObj),
  });

  const handleConvert = async (id: number) => {
    const res = await convertToInvoiceApi(id);
    if (res.success) {
      showToastMessageSuccess(res.message);
      refetch();
    }
  };

  const HEADER_DATA = [
    {
      title: "Type",
      id: "type",
      class: "min-w-100px",
      customRender: (item: any) => (
        <span
          className={`badge badge-light-${
            item.isInvoice ? "primary" : "warning"
          } fw-bold`}
        >
          {item.isInvoice ? "Invoice" : "Estimate"}
        </span>
      ),
    },
    {
      title: "Number",
      columnName: "invoiceNoFormatted",
      id: "no",
      class: "min-w-120px",
    },
    {
      title: "Contact",
      columnName: "contactName",
      id: "name",
      class: "min-w-150px",
    },
    {
      title: "Phone",
      columnName: "contactNumber",
      id: "phone",
      class: "min-w-120px",
    },
    {
      title: "Date",
      id: "date",
      class: "min-w-120px",
      customRender: (item: any) => moment(item.billDate).format("DD MMM YYYY"),
    },
    {
      title: "Amount",
      id: "amt",
      class: "min-w-100px",
      customRender: (item: any) => <b>₹{item.totalAmount}</b>,
    },
    {
      title: "Status",
      id: "status",
      class: "min-w-100px",
      customRender: (item: any) => {
        if (!item.isInvoice) return <span className="text-muted">---</span>;
        return (
          <span
            className={`badge badge-light-${
              item.status === 2 ? "success" : "danger"
            }`}
          >
            {item.status === 2 ? "Paid" : "Pending"}
          </span>
        );
      },
    },
    // {
    //   title: "Action",
    //   id: "action",
    //   class: "text-end min-w-150px",
    //   customRender: (item: any) => (
    //     <div className="d-flex justify-content-end gap-2">
    //       {!item.isInvoice && (
    //         <button
    //           className="btn btn-icon btn-light-info btn-sm"
    //           title="Convert to Invoice"
    //           onClick={() => handleConvert(item.id)}
    //         >
    //           <i className="fa-solid fa-magic-wand-sparkles fs-3"></i>
    //         </button>
    //       )}
    //       {/* <button
    //         className="btn btn-icon btn-light-primary btn-sm"
    //         title="View PDF"
    //       >
    //         <i className="fa-solid fa-file-pdf fs-3"></i>
    //       </button> */}
    //       <PDFDownloadLink
    //         document={<CRMInvoicePDF data={item} brandInfo={brandInfo} />}
    //         fileName={`${item.isInvoice ? "Invoice" : "Estimate"}_${
    //           item.invoiceNoFormatted || item.id
    //         }.pdf`}
    //       >
    //         {({ loading }) => (
    //           <button
    //             className="btn btn-icon btn-light-primary btn-sm"
    //             title="Download PDF"
    //           >
    //             {loading ? (
    //               <span className="spinner-border spinner-border-sm"></span>
    //             ) : (
    //               <i className="fa-solid fa-file-pdf fs-3"></i>
    //             )}
    //           </button>
    //         )}
    //       </PDFDownloadLink>
    //       <button
    //         className="btn btn-icon btn-light-success btn-sm"
    //         title="WhatsApp"
    //       >
    //         <i className="fa-brands fa-whatsapp fs-3"></i>
    //       </button>
    //     </div>
    //   ),
    // },

    {
      title: "Action",
      id: "action",
      class: "text-end min-w-150px",
      customRender: (item: any) => (
        <InvoiceActions
          item={item}
          brandInfo={brandInfo}
          handleConvert={handleConvert}
        />
      ),
    },
  ];

  return (
    <>
      <div className="d-flex flex-stack mb-5">
        <Title titleName="Invoices & Estimates" breadcrumbClass="d-none" />
        <div className="d-flex gap-3">
          <button
            className="btn btn-light-primary"
            onClick={() => {
              setCreateMode("inquiry");
              setShowModal(true);
            }}
          >
            From Inquiry
          </button>
          <button
            className="btn btn-primary"
            onClick={() => {
              setCreateMode("standalone");
              setShowModal(true);
            }}
          >
            + Add Standalone
          </button>
        </div>
      </div>

      <div className="card shadow-sm">
        <div className="card-body py-4">
          <ItemListTable
            headerData={HEADER_DATA}
            tableData={data || { success: true, data: { records: [] } }}
            loading={isLoading}
            title="Billing List"
            className=""
            actionIcon={[]}
            addItem=""
            getListData={() => refetch()}
            updateItem={() => {}}
          />
        </div>
      </div>

      {showModal && (
        <AddInvoiceModal
          show={showModal}
          handleClose={() => setShowModal(false)}
          onSuccess={() => refetch()}
          createFrom={createMode}
        />
      )}
    </>
  );
};

export default InvoiceList;
