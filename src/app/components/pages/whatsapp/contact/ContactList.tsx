import { KTSVG } from "@src/_metronic/helpers/components/KTSVG";
import ItemListTable from "@src/app/components/commomComponent/social/listTable/ItemListTable";
import { searchparam } from "@src/app/helpers/helperFunction";
import { useSearchObj } from "@src/app/hooks/useSearchObj";
import { useEffect, useState, useRef } from "react";
import { connect } from "react-redux";
import { Link, useLocation } from "react-router-dom";
import { CanvasModal } from "../../bot/EditBot/EditBotMobileModal/CanvasModal";
import { Modal } from "react-bootstrap";
import AddContact from "./AddContact";
import ContactConversation from "./ContactConversation";
import { WHATSAPP_GROUP, WHATSAPP_CONTACT_MESSAGES } from "@src/app/helpers/RoutesConstant";
import { useNavigate } from "react-router-dom";
import { getUserWhatsAppContactAction, getWhatsAppContactByIdAction, updateWhatsAppContactOptInAction } from "@src/app/reducers/whatsappReducers/manageContactReducer/whatsppContactAction";
import { getListOfUserGroupNameAction } from "@src/app/reducers/whatsappReducers/manageGroupReducer/whatsappGroupAction";
import { Title } from "@src/app/components/commomComponent/common/Title";
import { KTCard } from "@src/_metronic/helpers/components/KTCard";
import { TableHeader } from "@src/app/components/commomComponent/common/AnalyticsWrapper.tsx/HeaderWrapper/TableHeader";
import Loader from "@src/app/components/commomComponent/common/Loader";
import ItemListTableBody from "@src/app/components/commomComponent/social/listTable/ItemListTableBody";
import Pagination from "@src/app/components/commomComponent/common/Pagination";
import { ANALYTICS_PER_PAGE } from "@src/app/helpers/GlobalConstants";
import { Field } from "formik";
import MultiSelect from "@src/app/helpers/CustomSelect";
import SelectFilter from "@src/app/components/commomComponent/common/AnalyticsWrapper.tsx/HeaderWrapper/SelectFilter";
import ImportContacts from "./ImportContacts";
import { ExportWhatsAppContactService } from "@src/app/reducers/whatsappReducers/manageContactReducer/whatsppContactService";
import axios from "axios";
import { BOT_HAS_CONVERSATION_HISTORY } from "@src/app/helpers/config";
import moment from "moment";

interface Props {
    getUserWhatsAppContact: Function;
    loadingContact: boolean;
    error?: any;
    whatsappContacts: any;
    whatsappGroups: any;
    ListOfGroup: () => void;
    updateOptInStatus: (contactId: number, optIn: boolean, callback?: Function) => void;
    importLoading : boolean
}

const ContactList = ({
    getUserWhatsAppContact,
    loadingContact,
    error,
    whatsappContacts,
    whatsappGroups,
    ListOfGroup,
    updateOptInStatus,
    importLoading
}: Props) => {

    const navigate = useNavigate();
    const { searchObj, setSearchParams, searchParams } = useSearchObj();
    const [AddContactPopup, setAddContactPopup] = useState<boolean>(false);
    const [editSelectedContact, setEditSelectedContact] = useState<any | null>(null);
    const [importPopup , setImportPopup] = useState<boolean>(false);
    const [conversationPopup, setConversationPopup] = useState<boolean>(false);
    const [selectedContactForConversation, setSelectedContactForConversation] = useState<any | null>(null);
    const [conversationHistoryMap, setConversationHistoryMap] = useState<{[phoneNumber: string]: boolean}>({});

    const isInitialMount = useRef(true);
    
    useEffect(() => {
        const abortController = new AbortController();
        
        // On initial mount, load immediately without debounce
        if (isInitialMount.current) {
            isInitialMount.current = false;
            getUserWhatsAppContact({ ...searchObj });
            // Update sessionStorage
            try {
                sessionStorage.setItem('contactsListSearchParams', JSON.stringify(searchObj));
            } catch (e) {
                // Ignore storage errors
            }
            return () => {
                abortController.abort();
            };
        }
        
        // For subsequent changes, add a small delay to debounce rapid search changes
        const timeoutId = setTimeout(() => {
            getUserWhatsAppContact({ ...searchObj });
            // Update sessionStorage whenever searchObj changes to keep it in sync
            try {
                sessionStorage.setItem('contactsListSearchParams', JSON.stringify(searchObj));
            } catch (e) {
                // Ignore storage errors
            }
        }, 300);
        
        return () => {
            clearTimeout(timeoutId);
            abortController.abort();
        };
    }, [searchObj]);

    useEffect(() => {
        ListOfGroup();
    }, []);

    // Check conversation history for all contacts on current page (based on pagination size)
    useEffect(() => {
        const checkConversationHistory = async () => {
            if (!whatsappContacts?.data?.records) return;
            
            // Check all contacts on current page (records already filtered by pagination)
            const phoneNumbers: string[] = whatsappContacts.data.records
                .map((record: any) => record.phoneNumber as string)
                .filter((phone: string) => phone && !conversationHistoryMap[phone]); // Skip already checked
            
            if (phoneNumbers.length === 0) return;
            
            const uniquePhoneNumbers: string[] = [...new Set(phoneNumbers)];
            
            // Batch check with limited concurrency to avoid overwhelming the server
            const batchSize = 5;
            const historyMap: {[phoneNumber: string]: boolean} = { ...conversationHistoryMap };
            
            for (let i = 0; i < uniquePhoneNumbers.length; i += batchSize) {
                const batch = uniquePhoneNumbers.slice(i, i + batchSize);
                
                const historyChecks = await Promise.all(
                    batch.map(async (phoneNumber) => {
                        try {
                            const response = await axios.get(BOT_HAS_CONVERSATION_HISTORY, {
                                params: { phoneNumber },
                                timeout: 5000 // 5 second timeout per request
                            });
                            return { phoneNumber, hasHistory: response.data?.data?.hasHistory || false };
                        } catch (error) {
                            return { phoneNumber, hasHistory: false };
                        }
                    })
                );
                
                historyChecks.forEach(check => {
                    historyMap[check.phoneNumber] = check.hasHistory;
                });
                
                // Update state incrementally to show progress
                setConversationHistoryMap({ ...historyMap });
            }
        };
        
        // Check conversation history immediately if we have records, with minimal debounce
        if (whatsappContacts?.data?.records?.length > 0) {
            // Small debounce to avoid checking on every render, but keep it minimal
            const timeoutId = setTimeout(() => {
                checkConversationHistory();
            }, 100);
            
            return () => clearTimeout(timeoutId);
        }
    }, [whatsappContacts?.data?.records]);

    useEffect(() => {
        if(editSelectedContact!=null){
            setAddContactPopup(true);
        }
    }, [editSelectedContact]);

    const handleOptInToggle = (contactId: number, currentStatus: boolean) => {
        updateOptInStatus(contactId, !currentStatus, () => {
            getUserWhatsAppContact({ ...searchObj });
        });
    };

    const HEADER_DATA = [
        {
            class: "min-w-100px w-10",
            title: "First Name",
            id: "firstName",
            columnName: "firstName",
            customRender: (data: any, index: number) => (
                <div className="text-dark fw-bold mb-1 fs-6" key={index}>
                    {data.firstName}
                </div>
            ),
        },
        {
            class: "min-w-100px w-10",
            title: "Last Name",
            id: "lastName",
            columnName: "lastName",
            customRender: (data: any, index: number) => (
                <div className="text-dark fw-bold mb-1 fs-6" key={index}>
                    {data.lastName}
                </div>
            ),
        },
        {
            class: "min-w-100px w-15",
            title: "Company Name",
            id: "companyName",
            columnName: "companyName",
            customRender: (data: any, index: number) => (
                <div className="text-dark fw-bold mb-1 fs-6" key={index}>
                    {data.companyName}
                </div>
            ),
        },
        {
            class: "min-w-100px w-15",
            title: "Phone Number",
            id: "NULL",
            columnName: "phoneNumber",
            customRender: (data: any, index: number) => (
                <div className="text-dark fw-bold mb-1 fs-6" key={index}>
                    {data.phoneNumber}
                </div>
            ),
        },
        {
            class: "min-w-100px w-15",
            title: "Email",
            id: "Email",
            columnName: "Email",
            customRender: (data: any, index: number) => {
                return (
                    <div className="text-dark fw-bold mb-1 fs-6" key={index}>
                        {data.email}
                    </div>
                );
            },
        },
        {
            class: "min-w-100px w-10",
            title: "Created Date",
            id: "createdDate",
            columnName: "createdDate",
            customRender: (data: any, index: number) => (
                <div className="text-dark fw-bold mb-1 fs-6" key={index}>
                    {data.createdDate ? moment(data.createdDate).format("DD/MM/YYYY") : '-'}
                </div>
            ),
        },
        {
            class: "min-w-100px w-15",
            title: "Opt-In Status",
            id: "NULL",
            columnName: "optIn",
            customRender: (data: any, index: number) => (
                <div className="text-dark fw-bold mb-1 fs-6" key={index}>
                    <div className="orm-check form-check-solid form-check-custom form-switch">
                        <input
                            className="form-check-input w-sm-40px h-sm-23px w-35px h-25px cursor-pointer"
                            type="checkbox"
                            checked={data.optIn}
                            onChange={() => handleOptInToggle(data.id, data.optIn)}
                        />
                        <label className="form-check-label">{data.optIn ? "Opt In" : "Opt Out"}</label>
                    </div>
                </div>
            ),
        },
        {
            class: "min-w-100px w-10",
            title: "Action",
            id: "NULL",
            columnName: "contactId",
            customRender: (data: any, index: number) => (
                <div className="text-dark fw-bold mb-1 fs-6 d-flex gap-2" key={index}>
                    <button
                        title={"View Messages"}
                        onClick={() => {
                            // Store in sessionStorage as backup
                            try {
                                sessionStorage.setItem('contactsListSearchParams', JSON.stringify(searchObj));
                            } catch (e) {
                                // Ignore storage errors
                            }
                            navigate(`/whatsapp/${WHATSAPP_CONTACT_MESSAGES}/${data.id}`, {
                                state: {
                                    contactName: `${data.firstName || ''} ${data.lastName || ''}`.trim() || 'Unknown',
                                    phoneNumber: data.phoneNumber,
                                    previousSearchParams: searchObj // Preserve search, pagination, and sorting
                                }
                            });
                        }}
                        className="btn btn-icon btn-bg-light btn-active-color-primary btn-sm me-1"
                    >
                        <KTSVG
                            path="/media/icons/duotune/general/gen016.svg"
                            className="svg-icon-3"
                        />
                    </button>
                    {conversationHistoryMap[data.phoneNumber] && (
                        <button
                            title={"View Conversation"}
                            onClick={() => {
                                setSelectedContactForConversation(data);
                                setConversationPopup(true);
                            }}
                            className="btn btn-icon btn-bg-light btn-active-color-primary btn-sm me-1"
                        >
                            <i className="fas fa-eye"></i>
                        </button>
                    )}
                    <button
                        title={"Edit"}
                        onClick={() => setEditSelectedContact(data.id)}
                        className="btn btn-icon btn-bg-light btn-active-color-primary btn-sm me-1"
                    >
                        <KTSVG
                            path="/media/icons/duotune/art/art005.svg"
                            className="svg-icon-3"
                        />
                    </button>
                </div>
            ),
        }
    ];

    const onGroupFilterChange = (e: any) => {
        const groupId = e.target.value;
        if (groupId !== "all") {
            setSearchParams({
                ...searchObj,
                PageNumber: "1",
                groupId: groupId,
            });
        } else {
            const { groupId, ...rest } = searchObj;
            setSearchParams(rest);
        }
    };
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

    const ExtraButton = () => {
        return (
            <div className='d-flex gap-3 gap-lg-5 h-100 ms-5'>
                {/*For refetch and get the latest new template to sync with new template */}
                <div onClick={() => {setAddContactPopup(true); setEditSelectedContact(null);}} className='btn btn-sm btn-primary m-auto d-flex gap-1'>
                    <KTSVG
                        path="/media/icons/duotune/arrows/arr075.svg"
                        className="svg-icon-2 m-0"
                    />
                    <p className="mb-0 text-nowrap">Add Contact</p>
                </div>
                <Link to={`../${WHATSAPP_GROUP}`} className="btn btn-sm btn-primary  d-flex">
                    <KTSVG
                        path="/media/icons/duotune/communication/com014.svg"
                        className="svg-icon-2"
                    />
                    <p className="mb-0 text-nowrap">Manage Group</p>
                </Link>
            </div>
        )
    }

    const FilterComponent = () => {
        const [optOutFilter, setOptOutFilter] = useState<boolean>(searchParams.get('OptIn') === 'false');
        
        // Sync filter state with URL parameters
        useEffect(() => {
            setOptOutFilter(searchParams.get('OptIn') === 'false');
        }, [searchParams]);
        
        const handleOptOutChange = (e: React.ChangeEvent<HTMLInputElement>) => {
            const checked = e.target.checked;
            setOptOutFilter(checked);
            
            const newSearchObj: any = { ...searchObj, PageNumber: "1" };
            if (checked) {
                newSearchObj.OptIn = 'false'; // false = opted out contacts only
            } else {
                delete newSearchObj.OptIn; // null = all contacts
            }
            setSearchParams(newSearchObj);
        };

        return (
            <div className="d-flex gap-3 align-items-center">
                <SelectFilter
                    paramKey="groupId"
                    options={whatsappGroups?.data.map((group: any) => ({
                        value: group.id,
                        label: group.name,
                    }))}
                    isMulti={true}
                    placeholder="Select Groups"
                    style={{ width: "200px" }}
                />
                <div className="form-check form-check-custom form-check-solid">
                    <input
                        className="form-check-input"
                        type="checkbox"
                        id="optOutFilter"
                        checked={optOutFilter}
                        onChange={handleOptOutChange}
                    />
                    <label className="form-check-label text-nowrap" htmlFor="optOutFilter">
                        Opt Out Only
                    </label>
                </div>
            </div>
        )
    }

    const ImportButton = ()=> {
        return(
            <div>
               <button
                     type="button"
                     className="btn btn-light-primary"
                     onClick={() => setImportPopup(true) }
                   >
                     <KTSVG
                       path="/media/icons/duotune/arrows/arr091.svg"
                       className="svg-icon-2"
                     />
                     Import
                </button>
            </div>
        )
    }

    return (
        <>
            <div className="container-xxl app-container">
                <Title
                    titleName={`Contacts`}
                    backbtnClass="d-none"
                >
                    <ExtraButton />
                </Title>
                <KTCard>
                    <TableHeader
                        addFilter
                        filterComponent={<FilterComponent />}
                        exportToExcel={() => ExportWhatsAppContactService({ ...searchObj })}
                        sheetName="WhatsApp_Contacts"
                        extraComponent={<ImportButton />}
                    />
                    {loadingContact ? (
                        <Loader />
                    ) : (
                        <>
                            {whatsappContacts?.data?.records?.length > 0 ? (
                                <>
                                    <ItemListTableBody
                                        headerData={HEADER_DATA}
                                        tableData={whatsappContacts}
                                        handleSorting={handleSorting}
                                        sortingOrder={searchParams.get("SortType") || "Asc"}
                                        sortByColumn={searchParams.get("SortColumn")}
                                        error={error}
                                        loading={loadingContact}
                                    />

                                    <Pagination
                                        total_Record_Count={whatsappContacts?.data?.total_Record_Count}
                                        itemsPerPage={ANALYTICS_PER_PAGE}
                                        details={whatsappContacts?.data}
                                        parentClassName=" "
                                        handlePagination={() => { }}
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
                cancelFun={() => {setAddContactPopup(false); setEditSelectedContact(null);}}
                cancelBtn="Close"
                show={AddContactPopup}
                onHide={() => {setAddContactPopup(false); setEditSelectedContact(null);}}
                isButtons={false}
                scrollable={false}
                dialogClassName="modal-md"
            >
                <Modal.Header closeButton>
                    <Modal.Title>
                        {editSelectedContact ? "Edit Contact" : "Add Contact"}
                    </Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <div>
                        <AddContact 
                            onSuccess={() => { 
                                setAddContactPopup(false); 
                                setEditSelectedContact(null); 
                                getUserWhatsAppContact({ ...searchObj }); 
                            }} 
                            selectedContactId={editSelectedContact} 
                        />
                    </div>
                </Modal.Body>
                <Modal.Footer>
                    <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={() => {setAddContactPopup(false); setEditSelectedContact(null);}}
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        form="contact-form"
                        className="btn btn-primary"
                        disabled={loadingContact}
                    >
                        {loadingContact && <i className="fas fa-spinner fa-spin me-2"></i>}
                        {editSelectedContact ? "Update Contact" : "Save Contact"}
                    </button>
                </Modal.Footer>
            </CanvasModal>

            <CanvasModal
                cancelBtn="Close"
                show={importPopup}
                onHide={() => { setImportPopup(false); }}
                isButtons={false}
                scrollable={false}
                dialogClassName="modal-md"
            >
                <Modal.Header closeButton={!importLoading}>
                    <Modal.Title>
                        Import Contacts
                    </Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <div>
                        <ImportContacts/>
                    </div>
                </Modal.Body>
            </CanvasModal>

            <CanvasModal
                cancelBtn="Close"
                show={conversationPopup}
                onHide={() => { setConversationPopup(false); setSelectedContactForConversation(null); }}
                isButtons={false}
                scrollable={true}
                dialogClassName="modal-lg modal-dialog-scrollable"
            >
                <Modal.Header closeButton>
                    <Modal.Title>
                        {`${selectedContactForConversation?.firstName || ''} ${selectedContactForConversation?.lastName || ''}`.trim() 
                            ? `${`${selectedContactForConversation?.firstName || ''} ${selectedContactForConversation?.lastName || ''}`.trim()} - ${selectedContactForConversation?.phoneNumber}`
                            : selectedContactForConversation?.phoneNumber
                        }
                    </Modal.Title>
                </Modal.Header>
                <Modal.Body className="p-5" style={{ height: '60vh', display: 'flex', flexDirection: 'column' }}>
                    {selectedContactForConversation && (
                        <ContactConversation phoneNumber={selectedContactForConversation.phoneNumber} />
                    )}
                </Modal.Body>
            </CanvasModal>
        </>
    )
}

const mapStateToProps = (state: any) => ({
    loadingContact: state.whatsappContactReducer.loading,
    error: state.whatsappContactReducer.error,
    whatsappContacts: state.whatsappContactReducer.data,
    whatsappGroups: state.whatsappGroupListReducer.data,
    importLoading: state.whatsappContactImportReducer.loading
});

const mapDispatchToProps = (dispatch: any) => ({
    getUserWhatsAppContact: (searchObj: searchparam) => dispatch(getUserWhatsAppContactAction(searchObj)),
    ListOfGroup: () => dispatch(getListOfUserGroupNameAction()),
    updateOptInStatus: (contactId: number, optIn: boolean, callback?: Function) => 
        dispatch(updateWhatsAppContactOptInAction(contactId, optIn, callback)),
});

export default connect(mapStateToProps, mapDispatchToProps)(ContactList);
