import { KTCard, KTSVG, } from "@src/_metronic/helpers";
import { TableHeader } from "@src/app/components/commomComponent/common/AnalyticsWrapper.tsx/HeaderWrapper/TableHeader";
import Loader from "@src/app/components/commomComponent/common/Loader";
import Pagination from "@src/app/components/commomComponent/common/Pagination";
import { Title } from "@src/app/components/commomComponent/common/Title";
import FixedHeader from "@src/app/components/commomComponent/common/FixedHeader";
import ItemListTableBody from "@src/app/components/commomComponent/social/listTable/ItemListTableBody";
import { ANALYTICS_PER_PAGE } from "@src/app/helpers/GlobalConstants";
import { searchparam } from "@src/app/helpers/helperFunction";
import { whatsAppRelativePath } from "@src/app/helpers/relativePath";
import { WHATSAPP_CONTACTS } from "@src/app/helpers/RoutesConstant";
import { useSearchObj } from "@src/app/hooks/useSearchObj";
import { useEffect, useMemo, useState } from "react";
import { connect } from "react-redux";
import { useParams, useLocation } from "react-router-dom";
import moment from "moment";
import { WhatsAppMessageStatus } from "@src/app/helpers/globalVariables";
import { Modal, OverlayTrigger, Tooltip } from "react-bootstrap";
import { useAppDispatch } from "@src/app/hooks/hook";
import { MenuComponent } from "@src/_metronic/assets/ts/components";
import Select from 'react-select';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { getContactMessagesAction, getWhatsAppContactByIdAction } from "@src/app/reducers/whatsappReducers/manageContactReducer/whatsppContactAction";
import { CanvasModal } from "../../bot/EditBot/EditBotMobileModal/CanvasModal";
import ContactConversation from "./ContactConversation";

interface Props { 
  getContactMessages: (searchObj: searchparam, contactId: number) => void;
  getContactById: (contactId: string) => void;
  contactMessages: any;
  contactMessagesLoading: boolean;
  contactDetails: any;
  contactDetailsLoading: boolean;
}

const ContactMessagesList = ({ getContactMessages, getContactById, contactMessages, contactMessagesLoading, contactDetails, contactDetailsLoading }: Props) => {
  const { searchObj, setSearchParams, searchParams } = useSearchObj();
  const { contactId }: any = useParams();
  const location = useLocation();
  const [showErrorModal, setShowErrorModal] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [tableData, setTableData] = useState<any>(null);
  const [showConversationModal, setShowConversationModal] = useState(false);
  const dispatch = useAppDispatch();

  // Build back path with preserved search parameters from contacts list
  // Use location.state first, then fall back to sessionStorage for persistence
  const getBackPath = () => {
    const basePath = whatsAppRelativePath(WHATSAPP_CONTACTS);
    let previousSearchParams = location.state?.previousSearchParams;
    
    // Fall back to sessionStorage if location.state is not available
    if (!previousSearchParams) {
      try {
        const stored = sessionStorage.getItem('contactsListSearchParams');
        if (stored) {
          previousSearchParams = JSON.parse(stored);
        }
      } catch (e) {
        // Ignore parsing errors
      }
    }
    
    if (previousSearchParams) {
      // Build query string from preserved search parameters
      const queryParams = new URLSearchParams();
      Object.keys(previousSearchParams).forEach(key => {
        if (previousSearchParams[key] !== undefined && previousSearchParams[key] !== null && previousSearchParams[key] !== '') {
          queryParams.append(key, previousSearchParams[key]);
        }
      });
      const queryString = queryParams.toString();
      return queryString ? `${basePath}?${queryString}` : basePath;
    }
    
    return basePath;
  };

  // Fetch contact details on mount
  useEffect(() => {
    if (contactId) {
      getContactById(contactId);
    }
  }, [contactId]);

  useEffect(() => {
    getContactMessages({ ...searchObj }, contactId);
  }, [searchObj]);
  
  // Get contact name and phone from reducer, with fallback to location.state
  const firstName = contactDetails?.data?.firstName && contactDetails?.data?.firstName !== 'Unknown' ? contactDetails?.data?.firstName : '';
  const lastName = contactDetails?.data?.lastName && contactDetails?.data?.lastName !== 'Unknown' ? contactDetails?.data?.lastName : '';
  const contactName = firstName || lastName 
    ? `${firstName} ${lastName}`.trim()
    : (location.state?.contactName && location.state?.contactName !== 'Unknown' ? location.state?.contactName : '');
  const phoneNumber = contactDetails?.data?.phoneNumber || location.state?.phoneNumber || '';

  useEffect(() => {
    if (contactMessages?.data?.records) {
      setTableData(contactMessages);
    }
  }, [contactMessages]);

  // Check if any filters are active
  const hasActiveFilters = useMemo(() => {
    return !!(
      searchParams.get('status') ||
      searchParams.get('replied') ||
      searchParams.get('sendTimeFrom') ||
      searchParams.get('deliveryTimeFrom') ||
      searchParams.get('readTimeFrom')
    );
  }, [searchParams]);

  const FilterComponent = () => {
    const [filter, setFilter] = useState<any>({
      status: [],
      replied: 'all',
      sendTimeFrom: null,
      sendTimeTo: null,
      deliveryTimeFrom: null,
      deliveryTimeTo: null,
      readTimeFrom: null,
      readTimeTo: null,
    });

    useEffect(() => {
      MenuComponent.reinitialization();
    }, []);

    useEffect(() => {
      // Initialize filter from searchParams
      const statuses = searchParams.get('status');
      const replied = searchParams.get('replied');
      const sendTimeFrom = searchParams.get('sendTimeFrom');
      const sendTimeTo = searchParams.get('sendTimeTo');
      const deliveryTimeFrom = searchParams.get('deliveryTimeFrom');
      const deliveryTimeTo = searchParams.get('deliveryTimeTo');
      const readTimeFrom = searchParams.get('readTimeFrom');
      const readTimeTo = searchParams.get('readTimeTo');

      setFilter({
        status: statuses ? statuses.split(',').map((s: string) => ({ value: s, label: s })) : [],
        replied: replied || 'all',
        sendTimeFrom: sendTimeFrom ? moment(sendTimeFrom, 'DD-MM-YYYY').toDate() : null,
        sendTimeTo: sendTimeTo ? moment(sendTimeTo, 'DD-MM-YYYY').toDate() : null,
        deliveryTimeFrom: deliveryTimeFrom ? moment(deliveryTimeFrom, 'DD-MM-YYYY').toDate() : null,
        deliveryTimeTo: deliveryTimeTo ? moment(deliveryTimeTo, 'DD-MM-YYYY').toDate() : null,
        readTimeFrom: readTimeFrom ? moment(readTimeFrom, 'DD-MM-YYYY').toDate() : null,
        readTimeTo: readTimeTo ? moment(readTimeTo, 'DD-MM-YYYY').toDate() : null,
      });
    }, [searchParams]);

    const resetFilter = () => {
      const newSearchObj: any = { ...searchObj, PageNumber: "1" };
      
      delete newSearchObj.status;
      delete newSearchObj.replied;
      delete newSearchObj.sendTimeFrom;
      delete newSearchObj.sendTimeTo;
      delete newSearchObj.deliveryTimeFrom;
      delete newSearchObj.deliveryTimeTo;
      delete newSearchObj.readTimeFrom;
      delete newSearchObj.readTimeTo;

      setSearchParams(newSearchObj);
      
      setFilter({
        status: [],
        replied: 'all',
        sendTimeFrom: null,
        sendTimeTo: null,
        deliveryTimeFrom: null,
        deliveryTimeTo: null,
        readTimeFrom: null,
        readTimeTo: null,
      });
    };

    const filterData = () => {
      const newSearchObj: any = { ...searchObj, PageNumber: "1" };

      if (filter.status && filter.status.length > 0) {
        newSearchObj.status = filter.status.map((s: any) => s.value).join(',');
      } else {
        delete newSearchObj.status;
      }

      if (filter.replied && filter.replied !== 'all') {
        newSearchObj.replied = filter.replied;
      } else {
        delete newSearchObj.replied;
      }

      if (filter.sendTimeFrom) {
        newSearchObj.sendTimeFrom = moment(filter.sendTimeFrom).format('DD-MM-YYYY');
      } else {
        delete newSearchObj.sendTimeFrom;
      }

      if (filter.sendTimeTo) {
        newSearchObj.sendTimeTo = moment(filter.sendTimeTo).format('DD-MM-YYYY');
      } else {
        delete newSearchObj.sendTimeTo;
      }

      if (filter.deliveryTimeFrom) {
        newSearchObj.deliveryTimeFrom = moment(filter.deliveryTimeFrom).format('DD-MM-YYYY');
      } else {
        delete newSearchObj.deliveryTimeFrom;
      }

      if (filter.deliveryTimeTo) {
        newSearchObj.deliveryTimeTo = moment(filter.deliveryTimeTo).format('DD-MM-YYYY');
      } else {
        delete newSearchObj.deliveryTimeTo;
      }

      if (filter.readTimeFrom) {
        newSearchObj.readTimeFrom = moment(filter.readTimeFrom).format('DD-MM-YYYY');
      } else {
        delete newSearchObj.readTimeFrom;
      }

      if (filter.readTimeTo) {
        newSearchObj.readTimeTo = moment(filter.readTimeTo).format('DD-MM-YYYY');
      } else {
        delete newSearchObj.readTimeTo;
      }

      setSearchParams(newSearchObj);
    };

    return (
      <>
        <button
          type="button"
          className={`d-flex btn ${hasActiveFilters ? 'btn-primary' : 'btn-light-primary'}`}
          data-kt-menu-trigger="click"
          data-kt-menu-placement="bottom-end"
        >
          <KTSVG path="/media/icons/duotune/general/gen031.svg" className="svg-icon-2" />
          Filter
        </button>

        <div className="menu menu-sub menu-sub-dropdown w-350px w-md-400px" data-kt-menu="true">
          <div className="px-7 py-5">
            <div className="fs-5 text-dark fw-bolder">Filter Options</div>
          </div>

          <div className="separator border-gray-200"></div>

          <div className="px-7 py-5">
            {/* Status Multi-select */}
            <div className="mb-7" data-kt-menu-dismiss="false">
              <label className="form-label fs-6 fw-bold">Status</label>
              <div onClick={(e) => e.stopPropagation()}>
                <Select
                  isMulti
                  options={WhatsAppMessageStatus}
                  value={filter.status}
                  onChange={(selected) => setFilter({ ...filter, status: selected || [] })}
                  placeholder="Select Status"
                  isClearable
                  closeMenuOnSelect={false}
                  menuPortalTarget={document.body}
                  menuPosition="fixed"
                  className="react-select-container"
                  classNamePrefix="react-select"
                  styles={{
                    menuPortal: (base) => ({ ...base, zIndex: 9999 }),
                    menu: (base) => ({ ...base, zIndex: 9999 })
                  }}
                />
              </div>
            </div>

            {/* Replied Radio Buttons */}
            <div className="mb-7">
              <label className="form-label fs-6 fw-bold">Replied?</label>
              <div className="d-flex gap-5">
                <div className="form-check">
                  <input
                    className="form-check-input"
                    type="radio"
                    name="replied"
                    id="replied-all"
                    value="all"
                    checked={filter.replied === 'all'}
                    onChange={(e) => setFilter({ ...filter, replied: e.target.value })}
                  />
                  <label className="form-check-label" htmlFor="replied-all">
                    All
                  </label>
                </div>
                <div className="form-check">
                  <input
                    className="form-check-input"
                    type="radio"
                    name="replied"
                    id="replied-yes"
                    value="yes"
                    checked={filter.replied === 'yes'}
                    onChange={(e) => setFilter({ ...filter, replied: e.target.value })}
                  />
                  <label className="form-check-label" htmlFor="replied-yes">
                    Yes
                  </label>
                </div>
                <div className="form-check">
                  <input
                    className="form-check-input"
                    type="radio"
                    name="replied"
                    id="replied-no"
                    value="no"
                    checked={filter.replied === 'no'}
                    onChange={(e) => setFilter({ ...filter, replied: e.target.value })}
                  />
                  <label className="form-check-label" htmlFor="replied-no">
                    No
                  </label>
                </div>
              </div>
            </div>

            {/* Send Time Range */}
            <div className="mb-7" data-kt-menu-dismiss="false">
              <label className="form-label fs-6 fw-bold">Send Time</label>
              <div className="d-flex gap-2 align-items-center" onClick={(e) => e.stopPropagation()}>
                <DatePicker
                  selected={filter.sendTimeFrom}
                  onChange={(date) => setFilter({ ...filter, sendTimeFrom: date })}
                  selectsStart
                  startDate={filter.sendTimeFrom}
                  endDate={filter.sendTimeTo}
                  placeholderText="Start Date"
                  className="form-control form-control-sm"
                  dateFormat="dd/MM/yyyy"
                  isClearable
                  maxDate={new Date()}
                  showMonthDropdown
                  showYearDropdown
                  dropdownMode="select"
                />
                <span className="text-muted">to</span>
                <DatePicker
                  selected={filter.sendTimeTo}
                  onChange={(date) => setFilter({ ...filter, sendTimeTo: date })}
                  selectsEnd
                  startDate={filter.sendTimeFrom}
                  endDate={filter.sendTimeTo}
                  minDate={filter.sendTimeFrom}
                  placeholderText="End Date"
                  className="form-control form-control-sm"
                  dateFormat="dd/MM/yyyy"
                  isClearable
                  maxDate={new Date()}
                  showMonthDropdown
                  showYearDropdown
                  dropdownMode="select"
                />
              </div>
            </div>

            {/* Delivery Time Range */}
            <div className="mb-7" data-kt-menu-dismiss="false">
              <label className="form-label fs-6 fw-bold">Delivery Time</label>
              <div className="d-flex gap-2 align-items-center" onClick={(e) => e.stopPropagation()}>
                <DatePicker
                  selected={filter.deliveryTimeFrom}
                  onChange={(date) => setFilter({ ...filter, deliveryTimeFrom: date })}
                  selectsStart
                  startDate={filter.deliveryTimeFrom}
                  endDate={filter.deliveryTimeTo}
                  placeholderText="Start Date"
                  className="form-control form-control-sm"
                  dateFormat="dd/MM/yyyy"
                  isClearable
                  maxDate={new Date()}
                  showMonthDropdown
                  showYearDropdown
                  dropdownMode="select"
                />
                <span className="text-muted">to</span>
                <DatePicker
                  selected={filter.deliveryTimeTo}
                  onChange={(date) => setFilter({ ...filter, deliveryTimeTo: date })}
                  selectsEnd
                  startDate={filter.deliveryTimeFrom}
                  endDate={filter.deliveryTimeTo}
                  minDate={filter.deliveryTimeFrom}
                  placeholderText="End Date"
                  className="form-control form-control-sm"
                  dateFormat="dd/MM/yyyy"
                  isClearable
                  maxDate={new Date()}
                  showMonthDropdown
                  showYearDropdown
                  dropdownMode="select"
                />
              </div>
            </div>

            {/* Read Time Range */}
            <div className="mb-7" data-kt-menu-dismiss="false">
              <label className="form-label fs-6 fw-bold">Read Time</label>
              <div className="d-flex gap-2 align-items-center" onClick={(e) => e.stopPropagation()}>
                <DatePicker
                  selected={filter.readTimeFrom}
                  onChange={(date) => setFilter({ ...filter, readTimeFrom: date })}
                  selectsStart
                  startDate={filter.readTimeFrom}
                  endDate={filter.readTimeTo}
                  placeholderText="Start Date"
                  className="form-control form-control-sm"
                  dateFormat="dd/MM/yyyy"
                  isClearable
                  maxDate={new Date()}
                  showMonthDropdown
                  showYearDropdown
                  dropdownMode="select"
                />
                <span className="text-muted">to</span>
                <DatePicker
                  selected={filter.readTimeTo}
                  onChange={(date) => setFilter({ ...filter, readTimeTo: date })}
                  selectsEnd
                  startDate={filter.readTimeFrom}
                  endDate={filter.readTimeTo}
                  minDate={filter.readTimeFrom}
                  placeholderText="End Date"
                  className="form-control form-control-sm"
                  dateFormat="dd/MM/yyyy"
                  isClearable
                  maxDate={new Date()}
                  showMonthDropdown
                  showYearDropdown
                  dropdownMode="select"
                />
              </div>
            </div>

            <div className="d-flex justify-content-end">
              <button type="button" onClick={resetFilter} className="btn btn-light btn-sm btn-active-light-primary fw-bold me-2 px-6" data-kt-menu-dismiss="true">Reset</button>
              <button type="button" onClick={filterData} className="btn btn-primary btn-sm fw-bold px-6" data-kt-menu-dismiss="true">Apply</button>
            </div>
          </div>
        </div>
      </>
    );
  };

  const HEADER_DATA = [
    {
      class: "min-w-100px w-15",
      title: "Campaign Name",
      id: "campaignName",
      columnName: "campaignName",
      customRender: (data: any, index: number) => (
        <div className="text-dark fw-bold mb-1 fs-6" key={index}>{data.campaignName || '-'}</div>
      ),
    },
    {
      class: "min-w-100px w-15",
      title: "Template Name",
      id: "templateName",
      columnName: "templateName",
      customRender: (data: any, index: number) => (
        <div className="text-dark fw-bold mb-1 fs-6" key={index}>{data.templateName || '-'}</div>
      ),
    },
    {
      class: "min-w-100px w-15",
      title: "Send Time",
      id: "sentDate",
      columnName: "sentDate",
      customRender: (data: any, index: number) => (
        <div className="text-dark fw-bold mb-1 fs-6" key={index}>{data.sentDate ? moment(data.sentDate).format("DD-MM-YYYY hh:mm A") : "-"}</div>
      ),
    },
    {
      class: "min-w-100px w-15",
      title: "Delivery Time",
      id: "deliveredDate",
      columnName: "deliveredDate",
      customRender: (data: any, index: number) => (
        <div className="text-dark fw-bold mb-1 fs-6" key={index}>{data.deliveredDate ? moment(data.deliveredDate).format("DD-MM-YYYY hh:mm A") : "-"}</div>
      ),
    },
    {
      class: "min-w-100px w-15",
      title: "Read Time",
      id: "readDate",
      columnName: "readDate",
      customRender: (data: any, index: number) => (
        <div className="text-dark fw-bold mb-1 fs-6" key={index}>{data.readDate ? moment(data.readDate).format("DD-MM-YYYY hh:mm A") : "-"}</div>
      ),
    },
    {
      class: "min-w-100px w-10",
      title: "Status",
      id: "status",
      columnName: "status",
      customRender: (data: any, index: number) => (
        <div className="d-flex align-items-center gap-2" key={index}>
          <span className="text-dark fw-bold fs-6">{data.status}</span>
          {data.status?.toUpperCase() === 'FAILED' && data.errorMessage && (
            <button
              className="btn btn-sm btn-icon btn-bg-light btn-active-color-danger"
              onClick={() => {
                setErrorMessage(data.errorMessage);
                setShowErrorModal(true);
              }}
              title="View Error Message"
            >
              <i className="fas fa-exclamation-circle text-danger"></i>
            </button>
          )}
        </div>
      ),
    },
    {
      class: "min-w-100px w-10",
      title: "Reply",
      id: "reply",
      columnName: "reply",
      customRender: (data: any, index: number) => {
        const replyText = data.reply || "-";
        const getFirstTwoWords = (text: string) => {
          if (!text || text === "-") return text;
          const words = text.trim().split(/\s+/);
          return words.slice(0, 2).join(" ");
        };
        const truncatedReply = getFirstTwoWords(replyText);
        const hasMoreWords = replyText !== "-" && replyText.trim().split(/\s+/).length > 2;
        
        return (
          <div className="d-flex align-items-center gap-2" key={index}>
            <span className="text-dark fw-bold mb-1 fs-6">{truncatedReply}</span>
            {hasMoreWords && (
              <OverlayTrigger
                placement="top"
                overlay={<Tooltip id={`tooltip-reply-${index}`}>{replyText}</Tooltip>}
              >
                <i 
                  className="fas fa-info-circle text-primary cursor-pointer" 
                  style={{ fontSize: '0.875rem' }}
                ></i>
              </OverlayTrigger>
            )}
          </div>
        );
      },
    },
  ];

  const handleSorting = async (e: any) => {
    if (e.target.id !== "NULL") {
      let orderby = searchParams.get("SortType") || "Asc";
      setSearchParams({
        ...searchObj,
        PageNumber: "1",
        SortColumn: e.target.id,
        SortType: orderby === "Asc" ? "Desc" : "Asc",
      });
    }
  };

  const handlePagination = (pageNumber: number) => {
    setSearchParams({
      ...searchObj,
      PageNumber: pageNumber.toString(),
    });
  };

  const parseErrorMessage = (errorMsg: string): string => {
    try {
      const parsed = JSON.parse(errorMsg);
      // Try to extract the actual error message from WhatsApp API error format
      if (parsed?.error?.message) {
        return parsed.error.message;
      }
      if (parsed?.message) {
        return parsed.message;
      }
      // If it's valid JSON but doesn't match expected format, return formatted JSON
      return JSON.stringify(parsed, null, 2);
    } catch {
      // If it's not JSON, return as is
      return errorMsg;
    }
  };

  const RefetchButton = () => {
    return (
      <div className="d-flex gap-2">
        <button 
          className="btn btn-sm btn-primary m-auto" 
          onClick={() => setShowConversationModal(true)}
          title="View Conversation"
        >
          <i className="fas fa-eye me-1"></i>
          View Conversation
        </button>
        <button className="btn btn-sm btn-primary m-auto" onClick={() => getContactMessages({ ...searchObj }, contactId)}>
          <KTSVG path="/media/icons/duotune/arrows/arr029.svg" className="svg-icon-2 m-0" />
        </button>
      </div>
    );
  };

  return (
    <>
      <div className="container-xxl app-container pt-3 pt-lg-0">
        <FixedHeader>
          <Title
            titleName={contactName ? `${contactName} - ${phoneNumber}` : phoneNumber}
            path={getBackPath()}
          />
        </FixedHeader>
        <KTCard>
          <TableHeader
            addFilter
            filterComponent={<FilterComponent />}
            extraComponent={<RefetchButton />}
          />
          {contactMessagesLoading ? (
            <Loader />
          ) : (
            <>
              {contactMessages?.data?.records?.length > 0 ? (
                <>
                  <ItemListTableBody
                    headerData={HEADER_DATA}
                    tableData={tableData}
                    handleSorting={handleSorting}
                    sortingOrder={searchParams.get("SortType") || "Asc"}
                    sortByColumn={searchParams.get("SortColumn")}
                    error={null}
                    loading={contactMessagesLoading}
                  />

                  <Pagination
                    total_Record_Count={contactMessages?.data?.total_Record_Count}
                    itemsPerPage={ANALYTICS_PER_PAGE}
                    details={contactMessages?.data}
                    parentClassName=" "
                    handlePagination={handlePagination}
                  />
                </>
              ) : (
                <div className="text-gray-600 fw-bold fs-3 p-8 text-center">
                  No Messages Found
                </div>
              )}
            </>
          )}
        </KTCard>
      </div>

      {/* Error Message Modal */}
      <Modal
        show={showErrorModal}
        onHide={() => setShowErrorModal(false)}
        centered
        size="lg"
      >
        <Modal.Header closeButton className="bg-light-danger">
          <Modal.Title className="text-danger d-flex align-items-center">
            <i className="fas fa-exclamation-triangle me-2 fs-2"></i>
            <span>Error Message</span>
          </Modal.Title>
        </Modal.Header>
        <Modal.Body className="p-6">
          <div className="alert alert-danger mb-0">
            <div className="d-flex align-items-start">
              <i className="fas fa-times-circle fs-2 me-4 mt-1"></i>
              <div className="flex-grow-1">
                <p className="mb-0 text-dark fw-semibold" style={{ lineHeight: '1.6', wordBreak: 'break-word' }}>
                  {parseErrorMessage(errorMessage)}
                </p>
              </div>
            </div>
          </div>
        </Modal.Body>
        <Modal.Footer className="border-top">
          <button 
            className="btn btn-danger" 
            onClick={() => setShowErrorModal(false)}
          >
            Close
          </button>
        </Modal.Footer>
      </Modal>

      {/* Conversation Modal */}
      <CanvasModal
        cancelBtn="Close"
        show={showConversationModal}
        onHide={() => setShowConversationModal(false)}
        isButtons={false}
        scrollable={true}
        dialogClassName="modal-lg modal-dialog-scrollable"
      >
        <Modal.Header closeButton>
          <Modal.Title>
            {contactName ? `${contactName} - ${phoneNumber}` : phoneNumber}
          </Modal.Title>
        </Modal.Header>
                <Modal.Body className="p-5" style={{ height: '60vh', display: 'flex', flexDirection: 'column' }}>
                    {phoneNumber && (
                        <ContactConversation phoneNumber={phoneNumber} />
                    )}
                </Modal.Body>
      </CanvasModal>
    </>
  );
};

const mapStateToProps = (state: any) => ({
  contactMessages: state.whatsappContactMessagesReducer.data,
  contactMessagesLoading: state.whatsappContactMessagesReducer.loading,
  contactDetails: state.whatsappContactByIdReducer.data,
  contactDetailsLoading: state.whatsappContactByIdReducer.loading,
});

const mapDispatchToProps = (dispatch: any) => ({
  getContactMessages: (searchObj: searchparam, contactId: number) => 
    dispatch(getContactMessagesAction(searchObj, contactId)),
  getContactById: (contactId: string) => 
    dispatch(getWhatsAppContactByIdAction(contactId)),
});

export default connect(mapStateToProps, mapDispatchToProps)(ContactMessagesList);

