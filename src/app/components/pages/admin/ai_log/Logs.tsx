import "@src/_metronic/assets/sass/core/vendors/plugins/datatables/datatables.bundle.css";
import { CodeBlock } from "@src/_metronic/partials";
import { TableHeader } from "@src/app/components/commomComponent/common/AnalyticsWrapper.tsx/HeaderWrapper/TableHeader";
import Loader from "@src/app/components/commomComponent/common/Loader";
import ItemListTable from "@src/app/components/commomComponent/social/listTable/ItemListTable";
import "@src/app/components/commomComponent/social/pagination/styles/pagination.scss";
import { useSearchObj } from "@src/app/hooks/useSearchObj";
import { ChatBody, fetchAILogTable } from "@src/app/services/admin/aiLog";
import { useQuery } from "@tanstack/react-query";
import moment from "moment";
import { useEffect, useState } from "react";
import { Form, Modal } from "react-bootstrap";
import { useSearchParams } from "react-router-dom";
import { CanvasModal } from "../../bot/EditBot/EditBotMobileModal/CanvasModal";
type Props = {};

const Logs = (props: Props) => {
  const [modalData, setModalData] = useState<ChatBody | null>(null);
  const { setSearchParams, searchObj } = useSearchObj();
  const [isSuccess, setSuccess] = useState(searchObj.isSuccess || "");
  const Search = useSearchParams();

  const { isPending, error, data, isFetching, refetch } = useQuery({
    queryKey: ["ai_log"],
    queryFn: async () => fetchAILogTable(searchObj),
    refetchOnWindowFocus: false,
  });
  useEffect(() => {
    refetch();
  }, [Search[0]]);

  if (isPending) {
    return <Loader fullScreen style={{ minHeight: "73vh" }} />;
  }
  let messages: ChatBody[] = [];
  if (!isPending) {
    messages = data?.data.records || [];
  }
  let campaignTableHeader = [
    {
      class: "w-25",
      id: "companyName",
      columnName: "companyName",
      title: "Company Name",
    },
    {
      class: "w-25",
      id: "userName",
      columnName: "userName",
      title: "Phone Number",
    },
  
    {
      class: "w-25",
      id: "requestTime",
      columnName: "requestTime",
      title: "Date",
      customRender: (data: any) => {
        return (
          <div className="d-flex flex-column">
            {moment(data.requestTime).format("DD-MM-yyy HH:mm:ss A")}
          </div>
        );
      },
      style: { minWidth: 200, textAlign: "left" },
    },
    {
      class: "w-25",
      id: "isSuccess",
      columnName: "isSuccess",
      title: "Status",
      customRender: (data: any) => {
        return (
          <span
            className={`ms-2 badge badge-light-${
              data.isSuccess ? "success" : "danger"
            } fw-semibold`}
          >
            {data.isSuccess ? "Success" : "Failed"}
          </span>
        );
      },
      style: { minWidth: 100 },
    },
    {
      class: "w-25",
      id: "NULL",
      columnName: "id",
      title: "Actions",
      customRender: (data: any) => {
        return (
          <button
            type="button"
            className="btn btn-icon btn-bg-light btn-active-light-warning btn-sm me-1 no-drag"
            onClick={() => setModalData(data)}
            title="View"
          >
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
                {" "}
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
          </button>
        );
      },
      style: { minWidth: 200, textAlign: "left" },
    },
  ];
  return (
    <div>
      <div className="card">
          <div className="card-header p-0">
            <TableHeader rangePicker={true} />
            <div className="d-flex align-items-center p-sm-6 p-2 pt-sm-6 pt-2">
              <Form.Select
                aria-label="Choose Status"
                className="form-select form-select-solid"
                value={isSuccess}
                onChange={(value) => {
                  setSuccess(value.target.value);
                  if (value.target.value !== "") {
                    setSearchParams({
                      ...searchObj,
                      PageNumber: "1",
                      isSuccess: value.target.value,
                    });
                  } else {
                    const { isSuccess, ...rest } = searchObj;
                    setSearchParams(rest);
                  }
                }}
              >
                <option value="">All</option>
                <option value="true">Success</option>
                <option value="false">Failed</option>
              </Form.Select>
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
              {modalData &&
                `${modalData?.companyName} - ${modalData?.userName}`}
            </div>
          </Modal.Title>
        </Modal.Header>
        {modalData !== null && (
          <Modal.Body>
            <b className="mb-3">
              User Request : (
              {`${moment(modalData?.requestTime).format(
                "DD-MM-yyy HH:mm:ss A"
              )}`}
              )
            </b>
            <CodeBlock code={modalData?.requestBody} language="text" />

            <hr />
            <b>
              Forwarded : (
              {`${moment(modalData?.forwardTime).format(
                "DD-MM-yyy HH:mm:ss A"
              )}`}
              )
            </b>
            <CodeBlock
              code={modalData?.forwardBody?.replaceAll('\\"', '"').replaceAll("{","{ \n").replaceAll("}","\n}").replaceAll("[","[ \n").replaceAll("]","\n]").replaceAll("\\r","\n")
                .replaceAll("\\n","").replaceAll("\\","")} 
              language="javascript"
            />

            <hr />
            <b>
              Response Content : (
              {`${moment(modalData?.responseTime).format(
                "DD-MM-yyy HH:mm:ss A"
              )}`}
              )
            </b>
            <CodeBlock
              code={modalData?.responseContent?.replaceAll('\\"', '"').replaceAll("\\n","\n").replaceAll("\\","")}
              language="javascript"
            />
          </Modal.Body>
        )}
      </CanvasModal>
    </div>
  );
};

export default Logs;
