import React, { useEffect, useState } from "react";
import { connect } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { getVisitorsByBot } from "../../../../reducers/botReducers/GetVisitor/visitorAction";
import Loader from "../../../commomComponent/common/Loader";
import { getBotName } from "../../../../reducers/botReducers/MyBot/myBotactions";
import {
  adminRelativePath,
  botRelativePath,
} from "../../../../helpers/relativePath";
import { MANAGE_BOT, MY_BOT } from "../../../../helpers/RoutesConstant";
import { Title } from "@src/app/components/commomComponent/common/Title";
import { KTCard, KTSVG } from "@src/_metronic/helpers";
import { TableHeader } from "@src/app/components/commomComponent/common/AnalyticsWrapper.tsx/HeaderWrapper/TableHeader";
import FixedHeader from "@src/app/components/commomComponent/common/FixedHeader";
import { exportAllUserBotList, exportBotList } from "@src/app/reducers/botReducers/MyBot/myBotservice";
import ItemListTableBody from "@src/app/components/commomComponent/social/listTable/ItemListTableBody";
import { CanvasModal } from "../EditBot/EditBotMobileModal/CanvasModal";
import { Modal } from "react-bootstrap";
import Conversation from "./Conversation";
import { useAppDispatch, useAppSelector } from "@src/app/hooks/hook";
import Pagination from "@src/app/components/commomComponent/common/Pagination";
import { ANALYTICS_PER_PAGE } from "@src/app/helpers/GlobalConstants";
import { useSearchObj } from "@src/app/hooks/useSearchObj";

export interface Props {
  loading: boolean;
  visitors: any;
  getAllVisitorsByBot: any;
  visitorBotError: string;
}

const LeadsNew: React.FC<Props> = ({
  loading,
  visitors,
  getAllVisitorsByBot,
  visitorBotError,
}) => {
  const { botId }: any = useParams();
  let isAdmin = localStorage.getItem("role") === "Admin";
  const { searchObj, setSearchParams, searchParams } = useSearchObj();
  const [showModal, setShowModal] = useState(false);
  const [visitorUUId, setVisitorUUId] = useState<any>();
  const [selectedVisitor, setSelectedVisitor] = useState<any>(null);

  const { nameLoading, botName } = useAppSelector(
    (state: any) => state.myBotReducer
  );
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const getData = () => {
    if (botId) {
      // Check if SortColumn is missing in searchParams
      if (!searchParams.get("SortColumn")) {
        // Set searchParams with default values if missing
        setSearchParams({
          ...searchObj,
          PageNumber: "1",
          SortColumn: "date",
          SortType: "Desc",
        });
      } else {
        // Only call the API if searchParams are already set
        getAllVisitorsByBot({
          botId: botId,
          ...searchObj,
        });
      }
    }
  };
  
  // Fetch bot name on botId change
  useEffect(() => {
    if (botId) {
      dispatch(getBotName(Number(botId)));
    }
  }, [botId]);
  
  // Trigger getData when searchParams change
  useEffect(() => {
    getData();
  }, [searchParams]);
  

  if (nameLoading) {
    return <Loader fullScreen />;
  }

  const HEADER_DATA = [
    {
      class: "w-20",
      title: "Number / IP Address",
      id: "NULL",
      columnName: "visitorNumber",
      customRender: (data: any) => {
        return (
          <div
            className="d-flex flex-column cursor-pointer"
            onClick={() => {
              setSelectedVisitor(data);
              setShowModal(true);
              setVisitorUUId(data.visitorUUId);
            }}
          >
            <div className="fw-bold mb-1 fs-6 text-primary">
              {data.visitorNumber}
            </div>
          </div>
        );
      },
    },
    {
      class: "w-30",
      title: "Name",
      id: "name",
      columnName: "visitorName",
    },
    {
      class: "w-20",
      title: "Platform",
      id: "platform",
      columnName: "platform",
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
      style: { textAlign: "right" },
      columnName: "id",

      customRender: (data: any) => {
        return (
          <>
            <button
              className="btn btn-sm btn-icon btn-bg-light btn-active-color-primary"
              onClick={() => {
                setSelectedVisitor(data);
                setShowModal(true);
                setVisitorUUId(data.visitorUUId);
              }}
              title="View Conversation"
            >
              <i className="fas fa-eye"></i>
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
      <div className="app-container container-xxl pt-3 pt-lg-0">
        <FixedHeader>
          <Title
            titleName={`${nameLoading ? "" : botName} - Analytics`}
            path={
              isAdmin ? adminRelativePath(MANAGE_BOT) : botRelativePath(MY_BOT)
            }
            breadcrumbClass="d-none"
          />
        </FixedHeader>

        <KTCard>
          <TableHeader
            exportToExcel={() => exportBotList({ ...searchObj, botId: botId })}
            exportAllExcel={() => exportAllUserBotList({ ...searchObj, botId: botId })}
            sheetName={botName || ""}
            addFilter
            rangePicker
          />
          {loading ? (
            <Loader />
          ) : (
            <>
              {visitors?.data?.records?.length > 0 ? (
                <>
                  <ItemListTableBody
                    headerData={HEADER_DATA}
                    tableData={visitors}
                    handleSorting={handleSorting}
                    sortingOrder={searchParams.get("SortType") || "Asc"}
                    sortByColumn={searchParams.get("SortColumn")}
                    error={visitorBotError}
                    loading={loading}
                  />

                  <Pagination
                    total_Record_Count={visitors?.data?.total_Record_Count}
                    itemsPerPage={ANALYTICS_PER_PAGE}
                    details={visitors?.data}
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
      <CanvasModal
        dialogClassName="modal-lg modal-dialog-scrollable"
        show={showModal}
        onHide={() => {
          setShowModal(false);
          setSelectedVisitor(null);
          setVisitorUUId(null); // ✅ Reset visitorUUId when modal closes to prevent unnecessary API calls
        }}
        isButtons={false}
        scrollable={true}
      >
        <Modal.Header closeButton>
          <Modal.Title>
            {selectedVisitor?.visitorName 
              ? `${selectedVisitor.visitorName} - ${selectedVisitor?.visitorNumber || selectedVisitor?.visitorUUID || 'N/A'}`
              : (selectedVisitor?.visitorNumber || selectedVisitor?.visitorUUID || 'N/A')
            }
          </Modal.Title>
        </Modal.Header>
        <Modal.Body className="p-5" style={{ height: '60vh', display: 'flex', flexDirection: 'column' }}>
          {showModal && selectedVisitor && ( // ✅ Only render Conversation when modal is open and visitor is selected
            <Conversation visitorUUId={visitorUUId} phoneNumber={selectedVisitor?.visitorNumber} chatBotId={parseInt(botId)} />
          )}
        </Modal.Body>
      </CanvasModal>
    </>
  );
};

export const mapStateToProps = (state: any) => {
  return {
    loading: state.visitorReducer.loading,
    visitors: state.visitorReducer,

    visitorBotError: state.visitorReducer.visitorBotErr,
  };
};

export const mapDispatchToProps = (dispatch: any) => {
  return {
    getAllVisitorsByBot: (searchObj: any) =>
      dispatch(getVisitorsByBot(searchObj)),
  };
};

const connectEditFlow = connect(mapStateToProps, mapDispatchToProps)(LeadsNew);
export default connectEditFlow;
