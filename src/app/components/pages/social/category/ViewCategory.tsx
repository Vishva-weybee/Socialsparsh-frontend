import { FC, useEffect, useMemo } from "react";
import { connect } from "react-redux";
import { useSearchParams } from "react-router-dom";
import { KTSVG } from "../../../../../_metronic/helpers";
import ItemListTable from "../../../commomComponent/social/listTable/ItemListTable";
import { getSearchParameter } from "../../../../helpers/helperFunction";
import { searchparam } from "../../../../helpers/helperFunction";
import {
  adminRelativePath,
  socialRelativePath,
} from "../../../../helpers/relativePath";
import {
  SOCIAL_CATEGORY_ADD,
  SOCIAL_CATEGORY_EDIT,
} from "../../../../helpers/RoutesConstant";
import {
  updateCategoryStatus,
  viewCategory,
} from "../../../../reducers/socialReducers/category/categoryAction";
import TableActions from "../../../commomComponent/social/listTable/TableActions";

const ACTION_ICONS = [
  {
    to: SOCIAL_CATEGORY_EDIT,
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
  categoryListData: any;
  updateCategoryStatusDispatch: any;
  getAllCategoryData: any;
  loading?: any;
};

const ViewCategory: FC<props> = ({
  categoryListData,
  updateCategoryStatusDispatch,
  getAllCategoryData,
  loading,
}) => {
  const [searchParam, setSearchParam] = useSearchParams();
  const searchObj = useMemo(
    () => getSearchParameter(searchParam),
    [searchParam]
  );

  useEffect(() => {
    getAllCategoryData({ ...searchObj });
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
      title: "Description",
      id: "Description",
      columnName: "description",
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
      title: "Globle",
      id: "IsGloble",
      columnName: "isGloble",
      customRender: (data: any, index: number) => (
        <>
          {!data.isGloble && (
            <span className="fs-7 badge badge-light-danger">False</span>
          )}
          {data.isGloble && (
            <span className="fs-7 badge badge-light-success">True</span>
          )}
        </>
      ),
    },
    {
      class: "min-w-125px",
      title: "Action",
      id: "NULL",
      style: { textAlign: "right" },
      customRender: (data: any, index: number) => (
        <TableActions
          data={data}
          key={index}
          editUrl={adminRelativePath(
            SOCIAL_CATEGORY_EDIT.replace(":id", data.id)
          )}
          onStatusChange={(id: any, isActive: boolean) =>
            updateCategoryStatusDispatch(id, isActive, () =>
              getAllCategoryData({ ...searchObj })
            )
          }
          statusKey="isActive"
        />
      ),
    },
  ];

  return (
    <div>
      <ItemListTable
        className="card-lg mb-5 mb-xl-8"
        tableData={categoryListData.categoryAllData}
        headerData={HEADER_DATA}
        title="Category"
        actionIcon={ACTION_ICONS}
        updateItem={updateCategoryStatusDispatch}
        getListData={getAllCategoryData}
        addItem={adminRelativePath(SOCIAL_CATEGORY_ADD)}
        loading={categoryListData.loading}
        error={categoryListData.error}
      />
    </div>
  );
};

const mapStateToProps = (state: any) => {
  return {
    categoryListData: state.categoryListReducer,
  };
};

const mapDispatchToProps = (dispatch: any) => {
  return {
    updateCategoryStatusDispatch: (id: any, isActive: boolean, callback: any) =>
      dispatch(updateCategoryStatus({ isActive }, id, callback)),
    getAllCategoryData: (searchObj: searchparam) =>
      dispatch(viewCategory(searchObj)),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(ViewCategory);
