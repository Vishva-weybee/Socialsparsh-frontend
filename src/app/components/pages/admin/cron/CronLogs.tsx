import { KTSVG } from "@src/_metronic/helpers";
import { TableHeader } from "@src/app/components/commomComponent/common/AnalyticsWrapper.tsx/HeaderWrapper/TableHeader";
import Loader from "@src/app/components/commomComponent/common/Loader";
import ItemListTable from "@src/app/components/commomComponent/social/listTable/ItemListTable";
import { useSearchObj } from "@src/app/hooks/useSearchObj";
import {
  cronRecords,
  fetchCronLogs,
  fetchCronType,
} from "@src/app/services/admin/cronLogs";
import { useQuery } from "@tanstack/react-query";
import moment from "moment";
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { CanvasModal } from "../../bot/EditBot/EditBotMobileModal/CanvasModal";
import { Form, Modal } from "react-bootstrap";
import JsonView from "@uiw/react-json-view";
import { nordTheme } from "@uiw/react-json-view/nord";
import Select from "react-select";

const CronLogs = () => {
  const { searchObj, setSearchParams, searchParams } = useSearchObj();
  const Search = useSearchParams();
  const [showModal, setShowModal] = useState(false);
  const [json, setJson] = useState();

  const { isPending, error, data, isFetching, refetch } = useQuery({
    queryKey: ["cron_log"],
    queryFn: async () => fetchCronLogs(searchObj),
    refetchOnWindowFocus: false,
  });

  const { data: cronTypes, isPending: loadingCronType } = useQuery({
    queryKey: ["cron_type"],
    queryFn: async () => fetchCronType(),
    refetchOnWindowFocus: false,
  });

  useEffect(() => {
    refetch();
  }, [Search[0]]);

  if (isPending) {
    return <Loader fullScreen style={{ minHeight: "73vh" }} />;
  }

  var cronTableHeader = [
    {
      class: "w-20",
      id: "CronType",
      columnName: "cronType",
      title: "Cron Type",
      style: { verticalAlign: "top" },
    },
    {
      class: "w-20",
      id: "StartTime",
      columnName: "StartTime",
      title: "Start Time",
      style: { verticalAlign: "top" },
      customRender: (data: any) => {
        return (
          <div className="d-flex flex-column">
            {data.startTime
              ? moment(data.startTime).format("DD-MM-yyy hh:mm:ss")
              : "-"}
          </div>
        );
      },
    },
    {
      class: "w-25",
      id: "EndTime",
      columnName: "EndTime",
      title: "End Time",
      style: { verticalAlign: "top" },
      customRender: (data: cronRecords) => {
        return (
          <div className="d-flex flex-column">
            {data.endTime
              ? moment(data.endTime).format("DD-MM-yyy  hh:mm:ss.SSS")
              : "-"}
          </div>
        );
      },
    },
    {
      class: "w-10",
      id: "NULL",
      columnName: "isSuccess",
      title: "Success",
      style: { width: "5%", verticalAlign: "top" },
      customRender: (data: cronRecords) => {
        return (
          <div className="d-flex flex-column">{data.isSuccess.toString()}</div>
        );
      },
    },
    {
      class: "",
      id: "NULL",
      columnName: "",
      title: "Action",
      style: { width: "5%", verticalAlign: "top" },
      customRender: (data: cronRecords) => {
        return (
          <>
            <button
              className="btn btn-sm btn-icon btn-bg-light btn-active-color-primary"
              onClick={() => {
                setShowModal(true);
                setJson(JSON.parse(data.response));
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
    {
      class: "w-25",
      id: "NULL",
      columnName: "response",
      title: "Response",
      style: { verticalAlign: "top" },
    },
  ];

  const cronTypesArr = cronTypes
    ? Object.values(cronTypes).map((type: string) => {
        return { label: type, value: type };
      })
    : [];

  return (
    <div>
      <div className="card">
          <div className="card-header p-0">
            <TableHeader rangePicker={true} />
            <div className="d-flex align-items-center p-sm-6 p-2 pt-sm-6 pt-2">
              {loadingCronType ? (
                <Loader width={40} />
              ) : (
                <Select
                  placeholder="Cron Type"
                  options={[{ label: "All", value: "" }, ...cronTypesArr]}
                  className="min-w-225px"
                  defaultValue={searchObj.CronType || ""}
                  onChange={(e: any) => {
                    if (e.value == "") {
                      const { CronType, ...rest } = searchObj;
                      setSearchParams(rest);
                    } else {
                      setSearchParams({
                        ...searchObj,
                        PageNumber: "1",
                        CronType: e.value,
                      });
                    }
                  }}
                />
              )}
            </div>
          </div>
          <ItemListTable
            headerData={cronTableHeader}
            tableData={data}
            loading={isFetching}
            className={""}
            actionIcon={[]}
            title={""}
            updateItem={() => {}}
            getListData={() => {}}
            addItem={""}
          />

          <CanvasModal
            show={showModal}
            onHide={() => {
              setShowModal(false);
            }}
            isButtons={false}
            scrollable
            dialogClassName="modal-lg"
          >
            <Modal.Header closeButton>
              <Modal.Title>
                <div className="d-flex align-items-start flex-column">
                  <span className="head4">{`Response`}</span>
                </div>
              </Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <JsonView
                value={json}
                style={nordTheme}
                displayDataTypes={false}
                enableClipboard={false}
                className="p-3"
                displayObjectSize={false}
              />
            </Modal.Body>
          </CanvasModal>
        </div>
    </div>
  );
};

export default CronLogs;
