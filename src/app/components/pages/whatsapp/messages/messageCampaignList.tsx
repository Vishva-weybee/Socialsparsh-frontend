    const getStatusClass = (status: string) => {
        switch ((status || '').toUpperCase()) {
            case 'COMPLETED':
                return 'badge-light-success text-success';
            case 'FAILED':
                return 'badge-light-danger text-danger';
            case 'INPROGRESS':
            case 'IN_PROGRESS':
                return 'badge-light-warning text-warning';
            case 'PAUSED':
                return 'badge-light-info text-info';
            case 'SCHEDULED':
                return 'badge-light-info text-info';
            default:
                return 'badge-light-secondary text-muted';
        }
    };

import { KTCard, KTSVG } from "@src/_metronic/helpers";
import { TableHeader } from "@src/app/components/commomComponent/common/AnalyticsWrapper.tsx/HeaderWrapper/TableHeader";
import Loader from "@src/app/components/commomComponent/common/Loader";
import Pagination from "@src/app/components/commomComponent/common/Pagination";
import { Title } from "@src/app/components/commomComponent/common/Title";
import ItemListTableBody from "@src/app/components/commomComponent/social/listTable/ItemListTableBody";
import { ANALYTICS_PER_PAGE } from "@src/app/helpers/GlobalConstants";
import {
    searchparam,

} from "@src/app/helpers/helperFunction";
import { whatsAppRelativePath } from "@src/app/helpers/relativePath";
import {
    ADD_WHATSAPP_MESSAGE_CAMPAIGN,
    WHATSAPP_CAMPAIGN_DETAILS,
    VIEW_WHATSAPP_MESSAGE_CAMPAIGN,
} from "@src/app/helpers/RoutesConstant";
import { useSearchObj } from "@src/app/hooks/useSearchObj";
import {
    getTemplateListAction,
} from "@src/app/reducers/whatsappReducers/messageTemplateReducer/messageTemplateAction";
import { useEffect } from "react";
import { connect } from "react-redux";
import { Link, useLocation, useNavigate } from "react-router-dom";
import SelectFilter from "@src/app/components/commomComponent/common/AnalyticsWrapper.tsx/HeaderWrapper/SelectFilter";
import { getUserWhatsAppCampaignAction, pauseWhatsAppCampaignAction, resumeWhatsAppCampaignAction, resendFailedWhatsAppCampaignAction } from "@src/app/reducers/whatsappReducers/messageCampaignReducer/whatsappCampaignAction";
import moment from "moment";

interface Props {
    getTemplateList: () => void;
    templateList: any;
    templateListLoading: boolean;
    getUserWhatsAppCampaign: (searchObj: searchparam) => void;
    campaignList: any;
    campaignListLoading: boolean;
    pauseCampaign: (campaignId: number, callback?: Function) => void;
    resumeCampaign: (campaignId: number, callback?: Function) => void;
    resendFailedCampaign: (campaignId: number, callback?: Function) => void;
}

const MessageCampaignList = ({ templateList, templateListLoading, getTemplateList, getUserWhatsAppCampaign, campaignList, campaignListLoading, pauseCampaign, resumeCampaign, resendFailedCampaign }: Props) => {
    const { searchObj, setSearchParams, searchParams } = useSearchObj();
    const navigate = useNavigate();

    useEffect(() => {
        getUserWhatsAppCampaign({ ...searchObj });
        // Update sessionStorage whenever searchObj changes to keep it in sync
        try {
            sessionStorage.setItem('campaignsListSearchParams', JSON.stringify(searchObj));
        } catch (e) {
            // Ignore storage errors
        }
    }, [searchObj]);

    useEffect(() => {
        getTemplateList();
    }, [])

    const HEADER_DATA = [
        {
            class: "min-w-180px w-25",
            title: "Campaign Name",
            id: "name",
            columnName: "name",
            customRender: (data: any, index: number) => (
                <div className="text-dark fw-bold mb-1 fs-6">{data.name}</div>
            ),
        },
        {
            class: "min-w-160px w-20",
            title: "Template Name",
            id: "templateName",
            columnName: "templateName",
            customRender: (data: any, index: number) => (
                <div className="text-dark fw-bold mb-1 fs-6">{data.templateName}</div>
            ),
        },
        {
            class: "min-w-120px w-18",
            title: "Status",
            id: "status",
            columnName: "status",
            customRender: (data: any) => (
                <span
                    className={`badge fw-semibold text-uppercase ${getStatusClass(
                        data.status
                    )}`}
                >
                    {data.status ?? "—"}
                </span>
            ),
        },
        {
            class: "min-w-60px w-7",
            title: "Messages",
            id: "totalMessages",
            columnName: "totalMessage",
            style: { textAlign: "left" },
            customRender: (data: any) => (
                <div className="text-dark fw-semibold">{data.totalMessages}</div>
            ),
        },
        {
            class: "min-w-60px w-7",
            title: "Sent",
            id: "sentMessages",
            columnName: "sentMessages",
            style: { textAlign: "left" },
            customRender: (data: any) => (
                <div className="text-dark fw-semibold">{data.sentMessages}</div>
            ),
        },
        {
            class: "min-w-60px w-7",
            title: "Delivered",
            id: "deliveredMessages",
            columnName: "deliveredMessages",
            style: { textAlign: "left" },
            customRender: (data: any) => (
                <div className="text-dark fw-semibold">{data.deliveredMessages}</div>
            ),
        },
        {
            class: "min-w-60px w-7",
            title: "Read",
            id: "readMessages",
            columnName: "readMessages",
            style: { textAlign: "left" },
            customRender: (data: any) => (
                <div className="text-dark fw-semibold">{data.readMessages}</div>
            ),
        },
        {
            class: "min-w-60px w-7",
            title: "Failed",
            id: "failedMessages",
            columnName: "failedMessages",
            style: { textAlign: "left" },
            customRender: (data: any) => (
                <div className="text-dark fw-semibold">{data.failedMessages}</div>
            ),
        },
        {
            class: "min-w-110px w-12",
            title: "Created Date",
            id: "createdDate",
            columnName: "createdDate",
            customRender: (data: any) => (
                <div className="text-dark fw-semibold">{moment(data.createdDate).format("DD-MM-YYYY")}</div>
            ),
        },
        {
            class: "w-12",
            title: "",
            id: "NULL",
            style: { textAlign: "right" },
            columnName: "id",
            customRender: (data: any) => {
                const isInProgress = data.status === "INPROGRESS" || data.status === "IN_PROGRESS";
                const isPaused = data.status === "PAUSED";
                const hasFailedMessages = data.failedMessages > 0;
                const isFailed = data.status === "FAILED";
                const isPartiallyCompleted = data.status === "PARTIALLY_COMPLETED";
                
                return (
                    <div className="d-flex justify-content-end gap-2">
                        {isInProgress && (
                            <button
                                className="btn btn-sm btn-icon btn-bg-light btn-active-color-warning"
                                onClick={() => {
                                    pauseCampaign(data.id, () => {
                                        getUserWhatsAppCampaign({ ...searchObj });
                                    });
                                }}
                                title="Pause Campaign"
                            >
                                <i className="fas fa-pause"></i>
                            </button>
                        )}
                        {isPaused && (
                            <button
                                className="btn btn-sm btn-icon btn-bg-light btn-active-color-success"
                                onClick={() => {
                                    resumeCampaign(data.id, () => {
                                        getUserWhatsAppCampaign({ ...searchObj });
                                    });
                                }}
                                title="Resume Campaign"
                            >
                                <i className="fas fa-play"></i>
                            </button>
                        )}
                        {(isFailed || isPartiallyCompleted) && (
                            <button
                                className="btn btn-sm btn-icon btn-bg-light btn-active-color-danger"
                                onClick={() => {
                                    resendFailedCampaign(data.id, () => {
                                        getUserWhatsAppCampaign({ ...searchObj });
                                    });
                                }}
                                title="Resend Failed Messages"
                            >
                                <i className="fas fa-redo"></i>
                            </button>
                        )}
                        <button
                            className="btn btn-sm btn-icon btn-bg-light btn-active-color-primary"
                            onClick={() => {
                                // Store in sessionStorage as backup
                                try {
                                    sessionStorage.setItem('campaignsListSearchParams', JSON.stringify(searchObj));
                                } catch (e) {
                                    // Ignore storage errors
                                }
                                navigate(whatsAppRelativePath(`${VIEW_WHATSAPP_MESSAGE_CAMPAIGN}/${data.id}`), {
                                    state: {
                                        previousSearchParams: searchObj // Preserve search, pagination, and sorting
                                    }
                                });
                            }}
                            title="View Campaign"
                        >
                            <i className="fas fa-eye"></i>
                        </button>
                        <button
                            className="btn btn-sm btn-icon btn-bg-light btn-active-color-primary"
                            onClick={() => {
                                // Store in sessionStorage as backup
                                try {
                                    sessionStorage.setItem('campaignsListSearchParams', JSON.stringify(searchObj));
                                } catch (e) {
                                    // Ignore storage errors
                                }
                                navigate(whatsAppRelativePath(`${WHATSAPP_CAMPAIGN_DETAILS}/${data.id}`), {
                                    state: {
                                        previousSearchParams: searchObj // Preserve search, pagination, and sorting
                                    }
                                });
                            }}
                            title="View Message Details"
                        >
                            <KTSVG path="/media/icons/duotune/arrows/arr064.svg" className="svg-icon-2" />
                        </button>
                    </div>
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

    const FilterComponent = () => {
        return (
            <SelectFilter
                paramKey="templateId"
                options={templateList?.data.map((temp: any) => ({
                    value: temp.id,
                    label: temp.name,
                }))}
                isMulti={true}
                placeholder="Select Template"
                style={{ width: "200px" }}
            />
        )
    }
    
    const RefetchButton = () =>{
        return (
            <button className="btn btn-sm btn-primary m-auto" onClick={() => getUserWhatsAppCampaign({ ...searchObj })}>
                <KTSVG path="/media/icons/duotune/arrows/arr029.svg" className="svg-icon-2 m-0" />
            </button>
        );
    }

    return (
        <>
            <div className="app-container container-xxl">
                <Title titleName={`Campaigns`} backbtnClass="d-none">
                    <div className="d-flex justify-content-end gap-3 gap-md-5 h-100">
                        <Link
                            to={whatsAppRelativePath(ADD_WHATSAPP_MESSAGE_CAMPAIGN)}
                            className="btn btn-sm btn-primary"
                        >
                                <KTSVG
                                    path="/media/icons/duotune/arrows/arr075.svg"
                                    className="svg-icon-2"
                                />
                                Add Campaign
                        </Link>
                    </div>
                </Title>

                <KTCard>
                    <TableHeader
                        addFilter
                        filterComponent={templateListLoading ? <Loader width={50} /> : <FilterComponent />}
                        extraComponent={<RefetchButton />}
                    />
                    {campaignListLoading ? (
                        <Loader />
                    ) : (
                        <>
                            {campaignList?.data?.records?.length > 0 ? (
                                <>
                                    <ItemListTableBody
                                        headerData={HEADER_DATA}
                                        tableData={campaignList}
                                        handleSorting={handleSorting}
                                        sortingOrder={searchParams.get("SortType") || "Asc"}
                                        sortByColumn={searchParams.get("SortColumn")}
                                        error={""}
                                        loading={campaignListLoading}
                                    />

                                    <Pagination
                                        total_Record_Count={campaignList?.data?.total_Record_Count}
                                        itemsPerPage={ANALYTICS_PER_PAGE}
                                        details={campaignList?.data}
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
        </>
    );
};

const mapStateToProps = (state: any) => ({
    templateList: state.whatsappTemplateListReducer.data,
    templateListLoading: state.whatsappTemplateListReducer.loading,
    campaignList: state.whatsappCampaignsReducer.data,
    campaignListLoading: state.whatsappCampaignsReducer.loading,
});

const mapDispatchToProps = (dispatch: any) => ({
    getTemplateList: () => dispatch(getTemplateListAction()),
    getUserWhatsAppCampaign: (searchObj: searchparam) => dispatch(getUserWhatsAppCampaignAction(searchObj)),
    pauseCampaign: (campaignId: number, callback?: Function) => dispatch(pauseWhatsAppCampaignAction(campaignId, callback)),
    resumeCampaign: (campaignId: number, callback?: Function) => dispatch(resumeWhatsAppCampaignAction(campaignId, callback)),
    resendFailedCampaign: (campaignId: number, callback?: Function) => dispatch(resendFailedWhatsAppCampaignAction(campaignId, callback)),
});

export default connect(
    mapStateToProps,
    mapDispatchToProps
)(MessageCampaignList);
