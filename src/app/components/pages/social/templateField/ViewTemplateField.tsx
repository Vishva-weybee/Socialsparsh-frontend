import { FC, useEffect, useMemo } from "react";
import { connect } from "react-redux";
import { useSearchParams } from "react-router-dom";
import { KTSVG } from "../../../../../_metronic/helpers";
import ItemListTable from "../../../commomComponent/social/listTable/ItemListTable";
import { getSearchParameter } from "../../../../helpers/helperFunction";
import { searchparam } from "../../../../helpers/helperFunction";
import { adminRelativePath } from "../../../../helpers/relativePath";
import {
  SOCIAL_ADD_TEMPLATE_FIELD,
  SOCIAL_EDIT_TEMPLATE_FIELD,
} from "../../../../helpers/RoutesConstant";
import {
  updateTemplateFieldStatus,
  viewTemplateField,
} from "../../../../reducers/socialReducers/templateField/templateFieldAction";

const HEADER_DATA = [
  {
    class: "min-w-100px",
    title: "Name",
    id: "Name",
    columnName: "name",
  },
  {
    class: "min-w-100px",
    title: "Type",
    id: "TemplateFieldTypeId",
    columnName: "fieldType",
  },
  {
    class: "w-400px",
    title: "Is Required",
    id: "NULL",
    columnName: "isRequired",
  },
  {
    class: "min-w-100px",
    title: "Status",
    id: "IsActive",
  },
  {
    class: "min-w-125px",
    title: "Action",
    id: "NULL",
  },
];

const ACTION_ICONS = [
  {
    to: SOCIAL_EDIT_TEMPLATE_FIELD,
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
  templateFieldListData: any;
  getTemplateFieldAllData: Function;
  updateTemplateFieldStatus: Function;
};

const ViewTemplateField: FC<props> = ({
  templateFieldListData,
  getTemplateFieldAllData,
  updateTemplateFieldStatus,
}) => {
  const [searchParam, setSearchParam] = useSearchParams();
  const searchObj = useMemo(
    () => getSearchParameter(searchParam),
    [searchParam]
  );

  useEffect(() => {
    getTemplateFieldAllData({ ...searchObj });
  }, []);

  return (
    <div>
      {/* {templateFieldListData.loading && <Loader />}
      {templateFieldListData.error && <ErrorMessage err={templateFieldListData.error}/>}
      {templateFieldListData.templateFieldAllData.success && */}
      <ItemListTable
        className="card-xxl-stretch mb-5 mb-xl-8"
        tableData={templateFieldListData.templateFieldAllData}
        headerData={HEADER_DATA}
        title="Template Field"
        actionIcon={ACTION_ICONS}
        updateItem={updateTemplateFieldStatus}
        getListData={getTemplateFieldAllData}
        addItem={adminRelativePath(SOCIAL_ADD_TEMPLATE_FIELD)}
        loading={templateFieldListData.loading}
        error={templateFieldListData.error}
      />

      {/* } */}
    </div>
  );
};

const mapStateToProps = (state: any) => {
  return {
    templateFieldListData: state.templateFieldListReducer,
  };
};

const mapDispatchToProps = (dispatch: any) => {
  return {
    getTemplateFieldAllData: (searchObj: searchparam) =>
      dispatch(viewTemplateField(searchObj)),
    updateTemplateFieldStatus: (formData: object, id: number) =>
      dispatch(updateTemplateFieldStatus(formData, id)),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(ViewTemplateField);
