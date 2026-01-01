import { FC, useEffect, useMemo } from "react";
import { connect } from "react-redux";
import { useSearchParams } from "react-router-dom";
import { KTSVG } from "../../../../../_metronic/helpers";
import moment from "moment";
import {
  getSearchParameter,
  searchparam,
} from "../../../../helpers/helperFunction";
import {
  adminRelativePath,
  socialRelativePath,
} from "../../../../helpers/relativePath";
import {
  SOCIAL_SUB_CATEGORY_ADD,
  SOCIAL_SUB_CATEGORY_EDIT,
} from "../../../../helpers/RoutesConstant";
import {
  updateSubCategoryStatus,
  viewSubCategory,
} from "../../../../reducers/socialReducers/category/categoryAction";
import ItemListTable from "../../../commomComponent/social/listTable/ItemListTable";
import TableActions from "../../../commomComponent/social/listTable/TableActions";
import { indexOf } from "lodash";

const ACTION_ICONS = [
  {
    to: SOCIAL_SUB_CATEGORY_EDIT,
    icon: (
      <KTSVG
        path="/media/icons/duotune/art/art005.svg"
        className="svg-icon-3"
      />
    ),
    title: "Edit",
  },
];

type props = {
  subCategoryListData: any;
  getAllSubCategoryData: Function;
  updateSubCategoryStatusDispatch: Function;
};

const ViewSubCategory: FC<props> = ({
  subCategoryListData,
  getAllSubCategoryData,
  updateSubCategoryStatusDispatch,
}) => {
  const [searchParam, setSearchParam] = useSearchParams();
  const searchObj = useMemo(
    () => getSearchParameter(searchParam),
    [searchParam]
  );

  useEffect(() => {
    getAllSubCategoryData({ ...searchObj });  
  }, []);
  const HEADER_DATA = [
    {
      class: "min-w-100px",
      title: "Name",
      id: "Name",
      columnName: "name",
    },
    {
      class: "min-w-100px",
      title: "Category",
      id: "CategoryName",
      columnName: "categoryName",
    },
    {
      class: "min-w-100px",
      title: "Event Date",
      id: "EventDate",
      customRender: (data: any, index: number) => (
        <>
          {data.eventDate != null ? (
            <span>{data.eventDate ? moment(data.eventDate).format("DD-MM-yyy") : "-"}</span>
          ):(
            <span>-</span>
          )}
        </>
      ),
    },
    {
      class: "min-w-100px",
      title: "End Date",
      id: "EndDate",
      customRender: (data: any, index: number) => (
        <>
          {data.endDate != null ? (
            <span>{data.endDate ? moment(data.endDate).format("DD-MM-yyy") : "-"}</span>
          ):(
            <span>-</span>
          )}
        </>
      ),
    },
    {
      class: "min-w-100px",
      title: "Status",
      id: "IsActive",
      customRender: (data: any, index: number) => (
        <>
          {!data.isActive && (
            <span className="fs-7 badge badge-light-danger">Deactive</span>
          )}
          {data.isActive && (
            <span className="fs-7 badge badge-light-success">Active</span>
          )}
        </>
      ),
    },
    {
      class: "min-w-100px",
      title: "Pre Reminder",
      id: "PreReminder",
      customRender: (data: any, index: number) => (
        <>
          {!data.preReminder && (
            <span className="fs-7 badge badge-light-danger">False</span>
          )}
          {data.preReminder && (
            <span className="fs-7 badge badge-light-success">True</span>
          )}
        </>
      ),
    },
    {
      class: "min-w-125px",
      title: "Action",
      id: "NULL",
      style: { textAlign: "left" },
      customRender: (data: any, index: number) => {
        return (
          <TableActions
            data={data}
            key={index}
            editUrl={adminRelativePath(
              SOCIAL_SUB_CATEGORY_EDIT.replace(":id", data.id)
            )}
            onStatusChange={(id: any, isActive: boolean) =>
              updateSubCategoryStatusDispatch(id, isActive, () =>
                getAllSubCategoryData({ ...searchObj })
              )
            }
            statusKey="isActive"
          />
        );
      },
    },
  ];
  return (
    <div>
      {/* {subCategoryListData.loading && <Loader />}
      {subCategoryListData.error && <ErrorMessage err={subCategoryListData.error}/>}
      {subCategoryListData && subCategoryListData.subCategoryAllData && subCategoryListData.subCategoryAllData.success && ( */}
      <ItemListTable
        className="card-lg mb-5 mb-xl-8"
        loading={subCategoryListData.loading}
        error={subCategoryListData.error}
        tableData={subCategoryListData.subCategoryAllData}
        headerData={HEADER_DATA}
        title="Sub Category"
        actionIcon={ACTION_ICONS}
        updateItem={updateSubCategoryStatusDispatch}
        getListData={getAllSubCategoryData}
        addItem={adminRelativePath(SOCIAL_SUB_CATEGORY_ADD)}
      />
      {/* )} */}
    </div>
  );
};

const mapStateToProps = (state: any) => {
  return {
    subCategoryListData: state.subCategoryListSocialReducer,
  };
};

const mapDispatchToProps = (dispatch: any) => {
  return {
    updateSubCategoryStatusDispatch: (
      id: any,
      isActive: object,
      callback: any
    ) => dispatch(updateSubCategoryStatus({ isActive }, id, callback)),
    getAllSubCategoryData: (searchObj: searchparam) =>
      dispatch(viewSubCategory(searchObj)),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(ViewSubCategory);
