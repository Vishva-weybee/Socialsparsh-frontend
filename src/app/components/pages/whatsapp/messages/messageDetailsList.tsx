import { KTCard, KTSVG, } from "@src/_metronic/helpers";
import { TableHeader } from "@src/app/components/commomComponent/common/AnalyticsWrapper.tsx/HeaderWrapper/TableHeader";
import Loader from "@src/app/components/commomComponent/common/Loader";
import Pagination from "@src/app/components/commomComponent/common/Pagination";
import { Title } from "@src/app/components/commomComponent/common/Title";
import FixedHeader from "@src/app/components/commomComponent/common/FixedHeader";
import ItemListTableBody from "@src/app/components/commomComponent/social/listTable/ItemListTableBody";
import { ANALYTICS_PER_PAGE } from "@src/app/helpers/GlobalConstants";
import { WHATSAPP_GROUP } from "@src/app/helpers/config";
import { searchparam, showToastMessageSuccess, showToastMessageFailure } from "@src/app/helpers/helperFunction";
import { whatsAppRelativePath } from "@src/app/helpers/relativePath";
import {
  WHATSAPP_CAMPAIGN,
} from "@src/app/helpers/RoutesConstant";
import { useSearchObj } from "@src/app/hooks/useSearchObj";
import { useEffect, useMemo, useRef, useState } from "react";
import { connect } from "react-redux";
import { useParams, useLocation } from "react-router-dom";
import { getUserWhatsAppCampaignDetailAction } from "@src/app/reducers/whatsappReducers/messageCampaignReducer/whatsappCampaignAction";
import moment from "moment";
import { WhatsAppMessageStatus } from "@src/app/helpers/globalVariables";
import { Modal, OverlayTrigger, Tooltip } from "react-bootstrap";
import Conversation from "../../bot/Leads/Conversation";
import { useAppDispatch } from "@src/app/hooks/hook";
import { MenuComponent } from "@src/_metronic/assets/ts/components";
import Select from 'react-select';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import axios from 'axios';
import { BOT_HAS_CONVERSATION_HISTORY } from "@src/app/helpers/config";

interface Props { 
  getUserWhatsAppCampaignDetail: (searchObj: searchparam, campaignId: number) => void;
  messagesDetails: any;
  messagesDetailsLoading: boolean;
}

const MessageDetailsList = ({ getUserWhatsAppCampaignDetail, messagesDetails, messagesDetailsLoading }: Props) => {
  const { searchObj, setSearchParams, searchParams } = useSearchObj();
    const { campId }: any = useParams();
    const location = useLocation();
    const [tableDate, setTableDate] = useState<any>(null);
  const [showModal, setShowModal] = useState(false);
  const [showErrorModal, setShowErrorModal] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [selectedContact, setSelectedContact] = useState<any>(null);
  const [conversationHistoryMap, setConversationHistoryMap] = useState<{[phoneNumber: string]: boolean}>({});
  const dispatch = useAppDispatch();

  // Build back path with preserved search parameters from campaigns list
  // Use location.state first, then fall back to sessionStorage for persistence
  const getBackPath = () => {
    const basePath = whatsAppRelativePath(WHATSAPP_CAMPAIGN);
    let previousSearchParams = location.state?.previousSearchParams;
    
    // Fall back to sessionStorage if location.state is not available
    if (!previousSearchParams) {
      try {
        const stored = sessionStorage.getItem('campaignsListSearchParams');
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

  useEffect(() => {
    getUserWhatsAppCampaignDetail({ ...searchObj }, campId);
  }, [searchObj]);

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

    const [filterGroups, setFilterGroups] = useState<any[]>([]);
    const [selectedFilterGroup, setSelectedFilterGroup] = useState<any>(null);
    const [newGroupName, setNewGroupName] = useState('');
    const [isCreatingNewGroup, setIsCreatingNewGroup] = useState(true);
    const [assigningToGroup, setAssigningToGroup] = useState(false);

    useEffect(() => {
      MenuComponent.reinitialization();
    }, []);

    // Load filter groups when filters become active
    useEffect(() => {
      if (hasActiveFilters && !isCreatingNewGroup) {
        loadFilterGroups();
      }
    }, [hasActiveFilters, isCreatingNewGroup]);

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
      
      // Remove all filter params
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
      
      // Add status filter
      if (filter.status && filter.status.length > 0) {
        newSearchObj.status = filter.status.map((s: any) => s.value).join(',');
      } else {
        delete newSearchObj.status;
      }
      
      // Add replied filter
      if (filter.replied !== 'all') {
        newSearchObj.replied = filter.replied;
      } else {
        delete newSearchObj.replied;
      }
      
      // Add date range filters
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

    const loadFilterGroups = async () => {
      try {
        const response = await axios.get(`${WHATSAPP_GROUP}/FilterGroupList`);
        if (response.data.success) {
          const groups = response.data.data.map((g: any) => ({ value: g.id, label: g.name }));
          setFilterGroups(groups);
        }
      } catch (error) {
        console.error('Error loading filter groups:', error);
      }
    };

    const handleAssignToGroup = async () => {
      if (isCreatingNewGroup && !newGroupName.trim()) {
        showToastMessageFailure('Please enter a group name');
        return;
      }
      
      if (!isCreatingNewGroup && !selectedFilterGroup) {
        showToastMessageFailure('Please select a filter group');
        return;
      }

      setAssigningToGroup(true);
      try {
        const requestData: any = {
          campaignId: parseInt(campId),
          groupType: 'Filter',
          // Send filter parameters to backend
          status: searchParams.get('status') || undefined,
          replied: searchParams.get('replied') || undefined,
          sendTimeFrom: searchParams.get('sendTimeFrom') || undefined,
          sendTimeTo: searchParams.get('sendTimeTo') || undefined,
          deliveryTimeFrom: searchParams.get('deliveryTimeFrom') || undefined,
          deliveryTimeTo: searchParams.get('deliveryTimeTo') || undefined,
          readTimeFrom: searchParams.get('readTimeFrom') || undefined,
          readTimeTo: searchParams.get('readTimeTo') || undefined,
        };

        if (isCreatingNewGroup) {
          requestData.name = newGroupName.trim();
          requestData.id = 0;
        } else {
          requestData.id = selectedFilterGroup?.value || 0;
          requestData.name = selectedFilterGroup?.label || '';
        }

        const response = await axios.post(`${WHATSAPP_GROUP}/AssignToFilterGroup`, requestData);

        const data = response.data;
        
        if (data.success) {
          const assignedCount = data.data.assignedCount || 0;
          const totalMembers = data.data.memberCount || 0;
          
          if (assignedCount === 0) {
            showToastMessageSuccess(`0 contacts assigned to group "${data.data.name}". All filtered contacts are already in this group (Total: ${totalMembers})`);
          } else {
            showToastMessageSuccess(`${assignedCount} contact${assignedCount !== 1 ? 's' : ''} assigned to group "${data.data.name}" (Total members: ${totalMembers})`);
          }
          
          setNewGroupName('');
          setSelectedFilterGroup(null);
          setIsCreatingNewGroup(false);
        } else {
          showToastMessageFailure(data.message || data.error?.errorMessage || 'Failed to assign contacts to group');
        }
      } catch (error: any) {
        console.error('Error assigning to group:', error);
        const errorMessage = error?.response?.data?.error?.errorMessage 
          || error?.response?.data?.message 
          || error?.message 
          || 'Failed to assign contacts to group';
        showToastMessageFailure(errorMessage);
      } finally {
        setAssigningToGroup(false);
      }
    };

    return (
      <>
        <button
          type="button"
          className={`d-flex btn ${hasActiveFilters ? 'btn-primary' : 'btn-light-primary'}`}
          data-kt-menu-trigger="click"
          data-kt-menu-placement="bottom-end"
        >
          <KTSVG
            path="/media/icons/duotune/general/gen031.svg"
            className="svg-icon-2"
          />
          Filter
        </button>

        <div
          className="menu menu-sub menu-sub-dropdown w-350px w-md-400px"
          data-kt-menu="true"
        >
          <div className="px-7 py-5">
            <div className="fs-5 text-dark fw-bolder">Filter Options</div>
          </div>

          <div className="separator border-gray-200"></div>

          <div className="px-7 py-5" data-kt-user-table-filter="form" style={{ maxHeight: '60vh', overflowY: 'auto' }}>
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
                    id="repliedAll"
                    value="all"
                    checked={filter.replied === 'all'}
                    onChange={(e) => setFilter({ ...filter, replied: e.target.value })}
                  />
                  <label className="form-check-label" htmlFor="repliedAll">
                    All
                  </label>
                </div>
                <div className="form-check">
                  <input
                    className="form-check-input"
                    type="radio"
                    name="replied"
                    id="repliedYes"
                    value="yes"
                    checked={filter.replied === 'yes'}
                    onChange={(e) => setFilter({ ...filter, replied: e.target.value })}
                  />
                  <label className="form-check-label" htmlFor="repliedYes">
                    Yes
                  </label>
                </div>
                <div className="form-check">
                  <input
                    className="form-check-input"
                    type="radio"
                    name="replied"
                    id="repliedNo"
                    value="no"
                    checked={filter.replied === 'no'}
                    onChange={(e) => setFilter({ ...filter, replied: e.target.value })}
                  />
                  <label className="form-check-label" htmlFor="repliedNo">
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
              <button
                type="button"
                onClick={resetFilter}
                className="btn btn-light btn-sm btn-active-light-primary fw-bold me-2 px-6"
                data-kt-menu-dismiss="true"
              >
                Reset
              </button>
              <button
                type="button"
                onClick={filterData}
                className="btn btn-primary btn-sm fw-bold px-6"
                data-kt-menu-dismiss="true"
              >
                Apply
              </button>
            </div>

            {/* Group Assignment Section */}
            {hasActiveFilters && (
              <>
                <div className="separator border-gray-200 my-5"></div>
                <div>
                  <div className="fs-6 text-dark fw-bold mb-4">Create / Assign to Filter Group</div>
                  
                  {/* Radio buttons for new or existing group */}
                  <div className="mb-4">
                    <div className="form-check mb-2">
                      <input
                        className="form-check-input"
                        type="radio"
                        name="groupOption"
                        id="createNewGroup"
                        checked={isCreatingNewGroup}
                        onChange={() => {
                          setIsCreatingNewGroup(true);
                          setSelectedFilterGroup(null);
                        }}
                      />
                      <label className="form-check-label" htmlFor="createNewGroup">
                        Create New Filter Group
                      </label>
                    </div>
                    <div className="form-check">
                      <input
                        className="form-check-input"
                        type="radio"
                        name="groupOption"
                        id="useExistingGroup"
                        checked={!isCreatingNewGroup}
                        onChange={() => {
                          setIsCreatingNewGroup(false);
                          setNewGroupName('');
                          loadFilterGroups();
                        }}
                      />
                      <label className="form-check-label" htmlFor="useExistingGroup">
                        Add to Existing Filter Group
                      </label>
                    </div>
                  </div>

                  {/* New Group Name Input */}
                  {isCreatingNewGroup && (
                    <div className="mb-4" data-kt-menu-dismiss="false">
                      <label className="form-label fs-7 fw-bold">New Group Name</label>
                      <input
                        type="text"
                        className="form-control form-control-sm"
                        placeholder="Enter group name"
                        value={newGroupName}
                        onChange={(e) => setNewGroupName(e.target.value)}
                      />
                    </div>
                  )}

                  {/* Existing Group Dropdown */}
                  {!isCreatingNewGroup && (
                    <div className="mb-4" data-kt-menu-dismiss="false">
                      <label className="form-label fs-7 fw-bold">Select Filter Group</label>
                      <div onClick={(e) => e.stopPropagation()}>
                        <Select
                          options={filterGroups}
                          value={selectedFilterGroup}
                          onChange={setSelectedFilterGroup}
                          placeholder="Select group"
                          isClearable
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
                  )}

                  {/* Assign Button */}
                  <div className="d-flex justify-content-end">
                    <button
                      type="button"
                      onClick={handleAssignToGroup}
                      className="btn btn-success btn-sm fw-bold px-6"
                      disabled={assigningToGroup || (isCreatingNewGroup ? !newGroupName : !selectedFilterGroup)}
                    >
                      {assigningToGroup ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                          Assigning...
                        </>
                      ) : (
                        'Assign Filtered Contacts'
                      )}
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </>
    );
  }
  useEffect(()=>{
    if (!messagesDetails?.data?.messageData) return;
    setTableDate({
      ...messagesDetails,
      data: messagesDetails.data.messageData, // override `data` with `messageData`
    })
    
    // Check conversation history for all contacts in the current page
    const checkConversationHistory = async () => {
      const phoneNumbers: string[] = messagesDetails.data.messageData.records?.map((record: any) => record.phoneNumber as string) || [];
      const uniquePhoneNumbers: string[] = [...new Set(phoneNumbers)];
      
      const historyChecks = await Promise.all(
        uniquePhoneNumbers.map(async (phoneNumber) => {
          try {
            const response = await axios.get(BOT_HAS_CONVERSATION_HISTORY, {
              params: { phoneNumber }
            });
            return { phoneNumber, hasHistory: response.data?.data?.hasHistory || false };
          } catch (error) {
            return { phoneNumber, hasHistory: false };
          }
        })
      );
      
      const historyMap: {[phoneNumber: string]: boolean} = {};
      historyChecks.forEach(check => {
        historyMap[check.phoneNumber] = check.hasHistory;
      });
      setConversationHistoryMap(historyMap);
    };
    
    checkConversationHistory();
  }, [messagesDetails]);

  const HEADER_DATA = [
    {
      class: "min-w-100px w-20",
      title: "Name",
      id: "name",
      columnName: "name",
      customRender: (data: any, index: number) => (
        <div className="text-dark fw-bold mb-1 fs-6" key={index}>{data.name}</div>
      ),
    },
    {
      class: "min-w-100px w-20",
      title: "Phone Number",
      id: "phoneNumber",
      columnName: "phoneNumber",
      customRender: (data: any, index: number) => (
        <div className="text-dark fw-bold mb-1 fs-6" key={index}>{data.phoneNumber}</div>
      ),
    },
    {
      class: "min-w-100px w-20",
      title: "Send Time",
      id: "sendTime",
      columnName: "sendTime",
      customRender: (data: any, index: number) => (
        <div className="text-dark fw-bold mb-1 fs-6" key={index}>{data.sentDate ? moment(data.sentDate).format("DD-MM-YYYY hh:mm A") : "-"}</div>
      ),
    },
    {
      class: "min-w-100px w-20",
      title: "Delivery Time",
      id: "deliveryTime",
      columnName: "deliveryTime",
      customRender: (data: any, index: number) => (
        <div className="text-dark fw-bold mb-1 fs-6" key={index}>{data.deliveredDate ? moment(data.deliveredDate).format("DD-MM-YYYY hh:mm A") : "-"}</div>
      ),
    },
    {
      class: "min-w-100px w-20",
      id: "readTime",
      columnName: "readTime",
      title: "Read Time",
      customRender: (data: any, index: number) => (
        <div className="text-dark fw-bold mb-1 fs-6" key={index}>{data.readDate ? moment(data.readDate).format("DD-MM-YYYY hh:mm A") : "-"}</div>
      ),
    },
    {
      class: "min-w-100px w-20",
      title: "Status",
      id: "NULL",
      columnName: "read",
      customRender: (data: any, index: number) => (
        <div className="d-flex align-items-center gap-2" key={index}>
          <span className={`fw-bold fs-6 ${data.status?.toUpperCase() === 'FAILED' ? 'text-danger' : 'text-dark'}`}>
            {data.status}
          </span>
          {data.status?.toUpperCase() === 'FAILED' && data.errorMessage && (
            <button
              className="btn btn-sm btn-icon btn-bg-light btn-active-color-danger"
              onClick={() => {
                // Parse JSON error if present
                let displayMessage = data.errorMessage;
                try {
                  const errorObj = JSON.parse(data.errorMessage);
                  displayMessage = errorObj?.error?.message || errorObj?.message || data.errorMessage;
                } catch (e) {
                  // If not JSON, use as is
                  displayMessage = data.errorMessage;
                }
                setErrorMessage(displayMessage);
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
      class: "min-w-100px w-20",
      title: "Reply",
      id: "NULL",
      columnName: "reply",
      customRender: (data: any, index: number) => {
        const replyText = data?.reply || "-";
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
      class: "w-10",
      title: "",
      id: "NULL",
      style: { textAlign: "right" },
      columnName: "id",
      customRender: (data: any) => {
        // Show view icon only if there's conversation history for this phone number
        const hasHistory = conversationHistoryMap[data.phoneNumber];
        
        if (!hasHistory) {
          return null;
        }
        
        return (
          <>
            <button
              className="btn btn-sm btn-icon btn-bg-light btn-active-color-primary"
              onClick={() => {
                setSelectedContact(data);
                setShowModal(true);
              }}
              title="View Conversation History"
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
      <button className="btn btn-sm btn-primary m-auto" onClick={() => getUserWhatsAppCampaignDetail({ ...searchObj }, campId)}>
        <KTSVG path="/media/icons/duotune/arrows/arr029.svg" className="svg-icon-2 m-0" />
      </button>
    );
  }

  return (
    <>
      <div className="app-container container-xxl pt-3 pt-lg-0">
        <FixedHeader>
          <Title 
            titleName={`${messagesDetails?.data?.campaignName || "Contact"}`}
            path={getBackPath()}
          />
        </FixedHeader>

        <KTCard>
          <TableHeader addFilter filterComponent={<FilterComponent/>} extraComponent={<RefetchButton />} />
          {messagesDetailsLoading ? (
            <Loader />
          ) : (
            <>
                {messagesDetails?.data?.messageData?.records?.length > 0 ? (
                <>
                  <ItemListTableBody
                    headerData={HEADER_DATA}
                    tableData={tableDate}
                    handleSorting={handleSorting}
                    sortingOrder={searchParams.get("SortType") || "Asc"}
                    sortByColumn={searchParams.get("SortColumn")}
                    error={""}
                      loading={messagesDetailsLoading}
                  />

                  <Pagination
                    total_Record_Count={
                        messagesDetails?.data?.messageData?.total_Record_Count
                    }
                    itemsPerPage={ANALYTICS_PER_PAGE}
                    details={messagesDetails?.data?.messageData}
                    parentClassName=" "
                    handlePagination={handlePagination}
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

      {/* Conversation Modal */}
      <Modal
        show={showModal}
        onHide={() => {
          setShowModal(false);
          setSelectedContact(null);
        }}
        size="lg"
        centered
        dialogClassName="modal-dialog-scrollable"
      >
        <Modal.Header closeButton>
          <Modal.Title>
            {selectedContact?.name 
              ? `${selectedContact.name} - ${selectedContact?.phoneNumber || 'N/A'}`
              : (selectedContact?.phoneNumber || 'N/A')
            }
          </Modal.Title>
        </Modal.Header>
        <Modal.Body className="p-5" style={{ height: "60vh", display: "flex", flexDirection: "column" }}>
          {selectedContact?.phoneNumber && <Conversation visitorUUId={undefined} phoneNumber={selectedContact.phoneNumber} />}
        </Modal.Body>
      </Modal>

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
    </>
  );
};

const mapStateToProps = (state: any) => ({
  messagesDetails: state.whatsappCampaignsReducer.data,
  messagesDetailsLoading: state.whatsappCampaignsReducer.loading,
});

const mapDispatchToProps = (dispatch: any) => ({
  getUserWhatsAppCampaignDetail: (searchObj: searchparam, campaignId: number) => dispatch(getUserWhatsAppCampaignDetailAction(searchObj, campaignId))
});

export default connect(mapStateToProps, mapDispatchToProps)(MessageDetailsList);
