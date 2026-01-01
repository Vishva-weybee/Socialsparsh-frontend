import { KTSVG } from "@src/_metronic/helpers/components/KTSVG";
import ItemListTable from "@src/app/components/commomComponent/social/listTable/ItemListTable";
import { useSearchObj } from "@src/app/hooks/useSearchObj";
import { useEffect, useState } from "react";
import { connect } from "react-redux";
import { CanvasModal } from "../../bot/EditBot/EditBotMobileModal/CanvasModal";
import { Modal } from "react-bootstrap";
import { WHATSAPP_CONTACTS } from "@src/app/helpers/RoutesConstant";
import { whatsAppRelativePath } from "@src/app/helpers/relativePath";
import AddGroup from "./AddGroup";
import { getUserWhatsAppGroupAction } from "@src/app/reducers/whatsappReducers/manageGroupReducer/whatsappGroupAction";
import { searchparam } from "@src/app/helpers/helperFunction";
import { Title } from "@src/app/components/commomComponent/common/Title";
import { KTCard } from "@src/_metronic/helpers/components/KTCard";
import { TableHeader } from "@src/app/components/commomComponent/common/AnalyticsWrapper.tsx/HeaderWrapper/TableHeader";
import Loader from "@src/app/components/commomComponent/common/Loader";
import ItemListTableBody from "@src/app/components/commomComponent/social/listTable/ItemListTableBody";
import Pagination from "@src/app/components/commomComponent/common/Pagination";
import { ANALYTICS_PER_PAGE } from "@src/app/helpers/GlobalConstants";
import Select from 'react-select';



interface Props {
    getUserWhatsAppGroup: Function;
    loadingGroups: boolean;
    error?: any;
    whatsappGroups: any;
}

const GroupList = ({
    getUserWhatsAppGroup,
    loadingGroups,
    error,
    whatsappGroups,
}: Props) => {

    const { searchObj, setSearchParams, searchParams } = useSearchObj();
    const [AddContactPopup, setAddContactPopup] = useState<boolean>(false)
    const [editSelectedGroup, setEditSelectedGroup] = useState<any | null>(null);

    useEffect(() => {
        // Set default GroupType to "User" if not already set
        const currentGroupType = searchParams.get('GroupType');
        if (!currentGroupType) {
            setSearchParams({ ...searchObj, GroupType: 'User' });
        } else {
            getUserWhatsAppGroup({ ...searchObj });
        }
    }, [searchObj]);

    useEffect(() => {
        if (editSelectedGroup != null) {
            setAddContactPopup(true);
        }
    }, [editSelectedGroup]);

    const HEADER_DATA = [
        {
            class: "min-w-100px w-25",
            title: "Group Name",
            id: "name",
            columnName: "name",
            customRender: (data: any, index: number) => (
                <div className="text-dark fw-bold mb-1 fs-6" key={index}>
                    {data.name}
                </div>
            ),
        },
        {
            class: "min-w-100px w-20",
            title: "Parent Group",
            id: "parentGroupName",
            columnName: "parentGroupName",
            customRender: (data: any, index: number) => (
                <div className="text-dark fw-bold mb-1 fs-6" key={index}>
                    {data.parentGroupName || "-"}
                </div>
            ),
        },
        {
            class: "min-w-100px w-15",
            title: "Group Type",
            id: "NULL",
            columnName: "groupType",
            customRender: (data: any, index: number) => (
                <div className="text-dark fw-bold mb-1 fs-6" key={index}>
                    {data.groupType === "Filter" ? (
                        <span className="badge badge-light-info">{data.groupType}</span>
                    ) : (
                        <span className="badge badge-light-primary">{data.groupType}</span>
                    )}
                </div>
            ),
        },
        {
            class: "min-w-100px w-20",
            title: "Total Contacts",
            id: "NULL",
            columnName: "memberCount",
            customRender: (data: any, index: number) => (
                <div className="text-dark fw-bold mb-1 fs-6" key={index}>
                    {data.memberCount}
                </div>
            ),
        },
        {
            class: "min-w-100px w-10",
            title: "Action",
            id: "NULL",
            columnName: "groupId",
            customRender: (data: any, index: number) => (
                <div className="text-dark fw-bold mb-1 fs-6" key={index}>
                    <button
                        title={"Edit"}
                        onClick={() => setEditSelectedGroup(data.id)}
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



    const GroupTypeFilter = () => {
        const groupTypeOptions = [
            { value: 'All', label: 'All Groups' },
            { value: 'User', label: 'User Groups' },
            { value: 'Filter', label: 'Filter Groups' }
        ];

        const currentGroupType = searchParams.get('GroupType') || 'User';
        const selectedOption = groupTypeOptions.find(opt => opt.value === currentGroupType);

        return (
            <div style={{ minWidth: '200px' }}>
                <Select
                    options={groupTypeOptions}
                    value={selectedOption}
                    onChange={(selected) => {
                        setSearchParams({
                            ...searchObj,
                            PageNumber: '1',
                            GroupType: selected?.value || 'User'
                        });
                    }}
                    placeholder="Select Group Type"
                    className="react-select-container"
                    classNamePrefix="react-select"
                />
            </div>
        );
    };

    const ExtraButton = () => {
        return (
            <div className='d-flex justify-content-end gap-3 gap-lg-5 h-100'>
                <div onClick={() => { setAddContactPopup(true), setEditSelectedGroup(null) }} className='btn btn-sm btn-primary m-auto'>
                    <KTSVG
                        path="/media/icons/duotune/arrows/arr075.svg"
                        className="svg-icon-2 m-0"
                    />
                    Add Group
                </div>
            </div>
        )
    }

    return (
        <>
            <div className="container-xxl app-container">
                <Title
                    titleName={`Groups`}
                    path={whatsAppRelativePath(WHATSAPP_CONTACTS)}
                >
                    <ExtraButton />
                </Title>
                <KTCard>
                    <TableHeader 
                        filterComponent={<GroupTypeFilter />}
                        addFilter={true}
                    />
                    {loadingGroups ? (
                        <Loader />
                    ) : (
                        <>
                            {whatsappGroups?.data?.records?.length > 0 ? (
                                <>
                                    <ItemListTableBody
                                        headerData={HEADER_DATA}
                                        tableData={whatsappGroups}
                                        handleSorting={handleSorting}
                                        sortingOrder={searchParams.get("SortType") || "Asc"}
                                        sortByColumn={searchParams.get("SortColumn")}
                                        error={error}
                                        loading={loadingGroups}
                                    />

                                    <Pagination
                                        total_Record_Count={whatsappGroups?.data?.total_Record_Count}
                                        itemsPerPage={ANALYTICS_PER_PAGE}
                                        details={whatsappGroups?.data}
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
                cancelFun={() => { setAddContactPopup(false); setEditSelectedGroup(null) }}
                cancelBtn="Close"
                show={AddContactPopup}
                onHide={() => { setAddContactPopup(false); setEditSelectedGroup(null) }}
                isButtons={false}
                scrollable={false}
                dialogClassName="modal-md"
            >
                <Modal.Header closeButton>
                    <Modal.Title>
                        {editSelectedGroup ? "Edit Group" : "Add Group"}
                    </Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <div>
                        <AddGroup onSuccess={() => {
                            setAddContactPopup(false);
                            setEditSelectedGroup(null);
                            getUserWhatsAppGroup({ ...searchObj });
                        }} selectedGroupId={editSelectedGroup} />
                    </div>
                </Modal.Body>
                <Modal.Footer>
                    <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={() => {setAddContactPopup(false); setEditSelectedGroup(null);}}
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        form="group-form"
                        className="btn btn-primary"
                        disabled={loadingGroups}
                    >
                        {loadingGroups && <i className="fas fa-spinner fa-spin me-2"></i>}
                        {editSelectedGroup ? "Update Group" : "Create Group"}
                    </button>
                </Modal.Footer>
            </CanvasModal>
        </>
    )
}

const mapStateToProps = (state: any) => ({
    loadingGroups: state.whatsappGroupReducer.loading,
    error: state.whatsappGroupReducer.error,
    whatsappGroups: state.whatsappGroupReducer.data,
});

const mapDispatchToProps = (dispatch: any) => ({
    getUserWhatsAppGroup: (searchObj: searchparam) => dispatch(getUserWhatsAppGroupAction(searchObj)),
});

export default connect(mapStateToProps, mapDispatchToProps)(GroupList);
