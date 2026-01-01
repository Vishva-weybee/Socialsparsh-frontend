import { connect } from "react-redux";
import { FC, useEffect, useMemo } from "react";
import { KTSVG } from "../../../../../_metronic/helpers";
import ItemListTable from "../../../commomComponent/social/listTable/ItemListTable";
import {
  SOCIAL_TEMPLATE_ADD,
  SOCIAL_TEMPLATE_EDIT,
} from "../../../../helpers/RoutesConstant";
import {
  updateTemplateStatus,
  viewTemplate,
} from "../../../../reducers/socialReducers/template/templateAction";
import {
  adminRelativePath,
  socialRelativePath,
} from "../../../../helpers/relativePath";
import { useSearchParams } from "react-router-dom";
import { getSearchParameter } from "../../../../helpers/helperFunction";
import { searchparam } from "../../../../helpers/helperFunction";
import TableActions from "../../../commomComponent/social/listTable/TableActions";

const ACTION_ICONS = [
  {
    to: SOCIAL_TEMPLATE_EDIT,
    icon: (
      <KTSVG
        path="/media/icons/duotune/art/art005.svg"
        className="svg-icon-3"
      />
    ),
    title: "Edit",
  },
  // {
  //   to: SOCIAL_VIEW_TEMPLATE_LAYOUT,
  //   icon: <i className="fa-solid fa-eye"></i>,
  //   title : "View"
  // }
];

type props = {
  templateListData: any;
  updateTemplateStatusDispatch: Function;
  getAllTemplateData: Function;
};

const ViewTemplate: FC<props> = ({
  templateListData,
  updateTemplateStatusDispatch,
  getAllTemplateData,
}) => {
  const [searchParam, setSearchParam] = useSearchParams();
  const searchObj = useMemo(
    () => getSearchParameter(searchParam),
    [searchParam]
  );

  useEffect(() => {
    getAllTemplateData({ ...searchObj });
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
      id: "category",
      columnName: "category",
      // customRender: (data: any, index: number) =>
      //   data.categories.length
      //     ? data.categories
      //         .map((categoryInfo: any) => categoryInfo.category)
      //         .join(",")
      //     : "-",
    },
    {
      class: "min-w-100px",
      title: "Sub Category",
      id: "subCategory",
      columnName: "subCategory",
      // customRender: (data: any, index: number) =>
      //   data.subCategories.length
      //     ? data.subCategories
      //         .map((categoryInfo: any) => categoryInfo.subCategory)
      //         .join(",")
      //     : "-",
    },
    {
      class: "min-w-100px",
      title: "Tag",
      id: "tag",
      columnName: "tag",
      // customRender: (data: any, index: number) =>
      //   data.tags.length
      //     ? data.tags.map((tagInfo: any) => tagInfo.tag).join(",")
      //     : "-",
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
      class: "min-w-125px",
      title: "Action",
      id: "NULL",
      style: { textAlign: "right" },
      customRender: (data: any, index: number) => (
        <TableActions
          data={data}
          key={index}
          editUrl={adminRelativePath(
            SOCIAL_TEMPLATE_EDIT.replace(":id", data.id)
          )}
          onStatusChange={(id: any, isActive: boolean) =>
            updateTemplateStatusDispatch(id, isActive, () =>
              getAllTemplateData({ ...searchObj })
            )
          }
          statusKey="isActive"
        />
      ),
    },
  ];

  return (
    <div className="viewTemplate">
      {/* {templateListData.loading && <Loader />}
      {templateListData.error && <ErrorMessage err={templateListData.error}/>}
      {templateListData.templateAllData.success && */}
      <ItemListTable
        className="card-lg mb-5 mb-xl-8"
        tableData={templateListData.templateAllData}
        headerData={HEADER_DATA}
        title="Template"
        actionIcon={ACTION_ICONS}
        updateItem={updateTemplateStatusDispatch}
        getListData={getAllTemplateData}
        addItem={adminRelativePath(SOCIAL_TEMPLATE_ADD)}
        loading={templateListData.loading}
        error={templateListData.error}
      />
      {/* } */}
    </div>
  );
};

const mapStateToProps = (state: any) => {
  return {
    templateListData: state.templateListReducer,
  };
};

const mapDispatchToProps = (dispatch: any) => {
  return {
    updateTemplateStatusDispatch: (id: any, isActive: object, callback: any) =>
      dispatch(updateTemplateStatus({ isActive }, id, callback)),
    getAllTemplateData: (searchObj: searchparam) =>
      dispatch(viewTemplate(searchObj)),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(ViewTemplate);
