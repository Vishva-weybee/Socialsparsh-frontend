import { FC, useEffect, useMemo } from "react";
import { connect } from "react-redux";
import { KTSVG } from "../../../../../_metronic/helpers";
import ItemListTable from "../../../commomComponent/social/listTable/ItemListTable";
import { searchparam } from "../../../../helpers/helperFunction";
import {
  adminRelativePath,
  socialRelativePath,
} from "../../../../helpers/relativePath";
import {
  SOCIAL_TAG_ADD,
  SOCIAL_TAG_EDIT,
} from "../../../../helpers/RoutesConstant";
import {
  updateTagStatus,
  viewTag,
} from "../../../../reducers/socialReducers/tag/tagAction";
import { getSearchParameter } from "../../../../helpers/helperFunction";
import { useSearchParams } from "react-router-dom";
import TableActions from "../../../commomComponent/social/listTable/TableActions";

const ACTION_ICONS = [
  {
    to: SOCIAL_TAG_EDIT,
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
  tagsListData: any;
  getAllTagData: Function;
  updateTagStatusDispatch: Function;
};

const ViewTag: FC<props> = ({
  tagsListData,
  getAllTagData,
  updateTagStatusDispatch,
}) => {
  const [searchParam, setSearchParam] = useSearchParams();
  const searchObj = useMemo(
    () => getSearchParameter(searchParam),
    [searchParam]
  );

  useEffect(() => {
    getAllTagData({ ...searchObj });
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
      customRender: (data: any, index: number) => {
        return (
          <TableActions
            data={data}
            key={index}
            editUrl={adminRelativePath(SOCIAL_TAG_EDIT.replace(":id", data.id))}
            onStatusChange={(id: any, isActive: boolean) =>
              updateTagStatusDispatch(id, isActive, () =>
                getAllTagData({ ...searchObj })
              )
            }
            statusKey="isActive"
          />
        );
      },
    },
  ];

  return (
    <>
      {/* {tagsListData.loading && <Loader />}
      {tagsListData.error && <ErrorMessage err={tagsListData.error} />}
      {tagsListData.tagAllData.success && ( */}
      <div className="viewTag">
        <ItemListTable
          className="card-xxl-stretch mb-5 mb-xl-8"
          loading={tagsListData.loading}
          error={tagsListData.error}
          tableData={tagsListData.tagAllData}
          headerData={HEADER_DATA}
          title="Tag"
          actionIcon={ACTION_ICONS}
          updateItem={updateTagStatusDispatch}
          getListData={getAllTagData}
          addItem={adminRelativePath(SOCIAL_TAG_ADD)}
        />
      </div>
      {/* )} */}
    </>
  );
};

const mapStateToProps = (state: any) => {
  return {
    tagsListData: state.tagListReducer,
  };
};

const mapDispatchToProps = (dispatch: any) => {
  return {
    getAllTagData: (searchObj: searchparam) => dispatch(viewTag(searchObj)),
    updateTagStatusDispatch: (id: number, isActive: object, callback: any) =>
      dispatch(updateTagStatus({ isActive }, id, callback)),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(ViewTag);
