import { KTCard, KTSVG } from "@src/_metronic/helpers";
import { TableHeader } from "@src/app/components/commomComponent/common/AnalyticsWrapper.tsx/HeaderWrapper/TableHeader";
import Loader from "@src/app/components/commomComponent/common/Loader";
import Pagination from "@src/app/components/commomComponent/common/Pagination";
import { Title } from "@src/app/components/commomComponent/common/Title";
import ItemListTableBody from "@src/app/components/commomComponent/social/listTable/ItemListTableBody";
import { ANALYTICS_PER_PAGE } from "@src/app/helpers/GlobalConstants";
import { searchparam } from "@src/app/helpers/helperFunction";
import { useSearchObj } from "@src/app/hooks/useSearchObj";
import { useEffect, useMemo, useState } from "react";
import { connect } from "react-redux";
import moment from "moment";
import { WhatsAppMessageStatus } from "@src/app/helpers/globalVariables";
import { Modal, OverlayTrigger, Tooltip } from "react-bootstrap";
import { MenuComponent } from "@src/_metronic/assets/ts/components";
import Select from 'react-select';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { getAllMessagesAction } from "@src/app/reducers/whatsappReducers/manageContactReducer/whatsppContactAction";
import { CanvasModal } from "../../bot/EditBot/EditBotMobileModal/CanvasModal";
import ContactConversation from "../contact/ContactConversation";
import { getTemplateListAction } from "@src/app/reducers/whatsappReducers/messageTemplateReducer/messageTemplateAction";
import { getUserWhatsAppCampaignAction } from "@src/app/reducers/whatsappReducers/messageCampaignReducer/whatsappCampaignAction";

interface Props {
  getAllMessages: (searchObj: searchparam) => void;
  messages: any;
  messagesLoading: boolean;
  getTemplateList: () => void;
  templateList: any;
  templateListLoading: boolean;
  getUserWhatsAppCampaign: (searchObj: searchparam) => void;
  campaignList: any;
  campaignListLoading: boolean;
}

const MessagesList = ({ getAllMessages, messages, messagesLoading, getTemplateList, templateList, templateListLoading, getUserWhatsAppCampaign, campaignList, campaignListLoading }: Props) => {
  const { searchObj, setSearchParams, searchParams } = useSearchObj();
  const [showErrorModal, setShowErrorModal] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [tableData, setTableData] = useState<any>(null);
  const [showConversationModal, setShowConversationModal] = useState(false);
  const [selectedPhoneNumber, setSelectedPhoneNumber] = useState<string>('');

  useEffect(() => {
    getAllMessages({ ...searchObj });
  }, [searchObj]);

  useEffect(() => {
    getTemplateList();
    // Only fetch campaigns when needed (for filter dropdown) - reduce page size to improve performance
    getUserWhatsAppCampaign({ PageNumber: "1", pagesize: "100" });
  }, []);

  useEffect(() => {
    if (messages?.data?.records) {
      setTableData(messages);
    }
  }, [messages]);

  // Check if any filters are active
  const hasActiveFilters = useMemo(() => {
    return !!(
      searchParams.get('status') ||
      searchParams.get('replied') ||
      searchParams.get('sendTimeFrom') ||
      searchParams.get('deliveryTimeFrom') ||
      searchParams.get('readTimeFrom') ||
      searchParams.get('CampaignIds') ||
      searchParams.get('TemplateIds')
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
      campaignIds: [],
      templateIds: [],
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
      const campaignIds = searchParams.get('CampaignIds');
      const templateIds = searchParams.get('TemplateIds');

      // Get campaign and template options
      const campaignOptions = campaignList?.data?.records?.map((camp: any) => ({ value: camp.id.toString(), label: camp.name })) || [];
      const templateOptions = templateList?.data?.map((temp: any) => ({ value: temp.id.toString(), label: temp.name })) || [];

      setFilter({
        status: statuses ? statuses.split(',').map((s: string) => ({ value: s, label: s })) : [],
        replied: replied || 'all',
        sendTimeFrom: sendTimeFrom ? moment(sendTimeFrom, 'DD-MM-YYYY').toDate() : null,
        sendTimeTo: sendTimeTo ? moment(sendTimeTo, 'DD-MM-YYYY').toDate() : null,
        deliveryTimeFrom: deliveryTimeFrom ? moment(deliveryTimeFrom, 'DD-MM-YYYY').toDate() : null,
        deliveryTimeTo: deliveryTimeTo ? moment(deliveryTimeTo, 'DD-MM-YYYY').toDate() : null,
        readTimeFrom: readTimeFrom ? moment(readTimeFrom, 'DD-MM-YYYY').toDate() : null,
        readTimeTo: readTimeTo ? moment(readTimeTo, 'DD-MM-YYYY').toDate() : null,
        campaignIds: campaignIds ? campaignIds.split(',').map((id: string) => {
          const found = campaignOptions.find((opt: any) => opt.value === id.trim());
          return found || { value: id.trim(), label: id.trim() };
        }) : [],
        templateIds: templateIds ? templateIds.split(',').map((id: string) => {
          const found = templateOptions.find((opt: any) => opt.value === id.trim());
          return found || { value: id.trim(), label: id.trim() };
        }) : [],
      });
    }, [searchParams, campaignList, templateList]);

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
      delete newSearchObj.CampaignIds;
      delete newSearchObj.TemplateIds;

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
        campaignIds: [],
        templateIds: [],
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

      if (filter.campaignIds && filter.campaignIds.length > 0) {
        newSearchObj.CampaignIds = filter.campaignIds.map((c: any) => c.value).join(',');
      } else {
        delete newSearchObj.CampaignIds;
      }

      if (filter.templateIds && filter.templateIds.length > 0) {
        newSearchObj.TemplateIds = filter.templateIds.map((t: any) => t.value).join(',');
      } else {
        delete newSearchObj.TemplateIds;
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

            {/* Campaign Multi-select */}
            <div className="mb-7" data-kt-menu-dismiss="false">
              <label className="form-label fs-6 fw-bold">Campaign</label>
              <div onClick={(e) => e.stopPropagation()}>
                <Select
                  isMulti
                  options={campaignListLoading ? [] : (campaignList?.data?.records?.map((camp: any) => ({ value: camp.id.toString(), label: camp.name })) || [])}
                  value={filter.campaignIds}
                  onChange={(selected) => setFilter({ ...filter, campaignIds: selected || [] })}
                  placeholder="Select Campaign"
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
                  isLoading={campaignListLoading}
                />
              </div>
            </div>

            {/* Template Multi-select */}
            <div className="mb-7" data-kt-menu-dismiss="false">
              <label className="form-label fs-6 fw-bold">Template</label>
              <div onClick={(e) => e.stopPropagation()}>
                <Select
                  isMulti
                  options={templateListLoading ? [] : (templateList?.data?.map((temp: any) => ({ value: temp.id.toString(), label: temp.name })) || [])}
                  value={filter.templateIds}
                  onChange={(selected) => setFilter({ ...filter, templateIds: selected || [] })}
                  placeholder="Select Template"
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
                  isLoading={templateListLoading}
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
      title: "Contact Name",
      id: "contactname",
      columnName: "name",
      customRender: (data: any, index: number) => (
        <div className="text-dark fw-bold mb-1 fs-6" key={index}>{data.name || '-'}</div>
      ),
    },
    {
      class: "min-w-100px w-12",
      title: "Phone Number",
      id: "phoneNumber",
      columnName: "phoneNumber",
      customRender: (data: any, index: number) => (
        <div className="text-dark fw-bold mb-1 fs-6" key={index}>{data.phoneNumber || '-'}</div>
      ),
    },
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
      class: "min-w-100px w-12",
      title: "Send Time",
      id: "sentDate",
      columnName: "sentDate",
      customRender: (data: any, index: number) => (
        <div className="text-dark fw-bold mb-1 fs-6" key={index}>{data.sentDate ? moment(data.sentDate).format("DD-MM-YYYY hh:mm A") : "-"}</div>
      ),
    },
    {
      class: "min-w-100px w-12",
      title: "Delivery Time",
      id: "deliveredDate",
      columnName: "deliveredDate",
      customRender: (data: any, index: number) => (
        <div className="text-dark fw-bold mb-1 fs-6" key={index}>{data.deliveredDate ? moment(data.deliveredDate).format("DD-MM-YYYY hh:mm A") : "-"}</div>
      ),
    },
    {
      class: "min-w-100px w-12",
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
    {
      class: "w-12",
      title: "",
      id: "NULL",
      style: { textAlign: "right" },
      columnName: "phoneNumber",
      customRender: (data: any, index: number) => (
        <div className="d-flex justify-content-end gap-2" key={index}>
          <button
            className="btn btn-sm btn-icon btn-bg-light btn-active-color-primary"
            onClick={() => {
              setSelectedPhoneNumber(data.phoneNumber);
              setShowConversationModal(true);
            }}
            title="View Conversation"
          >
            <i className="fas fa-eye"></i>
          </button>
        </div>
      ),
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
      if (parsed?.error?.message) {
        return parsed.error.message;
      }
      if (parsed?.message) {
        return parsed.message;
      }
      return JSON.stringify(parsed, null, 2);
    } catch {
      return errorMsg;
    }
  };

  const RefetchButton = () => {
    return (
      <button className="btn btn-sm btn-primary m-auto" onClick={() => getAllMessages({ ...searchObj })}>
        <KTSVG path="/media/icons/duotune/arrows/arr029.svg" className="svg-icon-2 m-0" />
      </button>
    );
  };

  return (
    <>
      <div className="container-xxl app-container pt-3 pt-lg-0">
        <Title titleName="Messages" backbtnClass="d-none" />
        <KTCard>
          <TableHeader
            addFilter
            filterComponent={<FilterComponent />}
            extraComponent={<RefetchButton />}
          />
          {messagesLoading ? (
            <Loader />
          ) : (
            <>
              {messages?.data?.records?.length > 0 ? (
                <>
                  <ItemListTableBody
                    headerData={HEADER_DATA}
                    tableData={tableData}
                    handleSorting={handleSorting}
                    sortingOrder={searchParams.get("SortType") || "Asc"}
                    sortByColumn={searchParams.get("SortColumn")}
                    error={null}
                    loading={messagesLoading}
                  />

                  <Pagination
                    total_Record_Count={messages?.data?.total_Record_Count}
                    itemsPerPage={ANALYTICS_PER_PAGE}
                    details={messages?.data}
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
        onHide={() => { setShowConversationModal(false); setSelectedPhoneNumber(''); }}
        isButtons={false}
        scrollable={true}
        dialogClassName="modal-lg modal-dialog-scrollable"
      >
        <Modal.Header closeButton>
          <Modal.Title>
            {selectedPhoneNumber}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body className="p-5" style={{ height: '60vh', display: 'flex', flexDirection: 'column' }}>
          {selectedPhoneNumber && (
            <ContactConversation phoneNumber={selectedPhoneNumber} />
          )}
        </Modal.Body>
      </CanvasModal>
    </>
  );
};

const mapStateToProps = (state: any) => ({
  messages: state.whatsappContactMessagesReducer?.data,
  messagesLoading: state.whatsappContactMessagesReducer?.loading,
  templateList: state.whatsappTemplateListReducer?.data,
  templateListLoading: state.whatsappTemplateListReducer?.loading,
  campaignList: state.whatsappCampaignsReducer?.data,
  campaignListLoading: state.whatsappCampaignsReducer?.loading,
});

const mapDispatchToProps = (dispatch: any) => ({
  getAllMessages: (searchObj: searchparam) => 
    dispatch(getAllMessagesAction(searchObj)),
  getTemplateList: () => 
    dispatch(getTemplateListAction()),
  getUserWhatsAppCampaign: (searchObj: searchparam) => 
    dispatch(getUserWhatsAppCampaignAction(searchObj)),
});

export default connect(mapStateToProps, mapDispatchToProps)(MessagesList);

