import { FC, useEffect } from "react";
import { connect } from "react-redux";
import { useParams } from "react-router-dom";
import ErrorMessage from "../../../../helpers/ErrorMessage";
import {
  adminRelativePath,
  socialRelativePath,
} from "../../../../helpers/relativePath";
import {
  SOCIAL_HOME_NEW,
  SOCIAL_TEMPLATE_FIELD_LIST_NEW,
} from "../../../../helpers/RoutesConstant";
import {
  getTemplateField,
  getTemplateFieldType,
} from "../../../../reducers/socialReducers/templateField/templateFieldAction";
import Loader from "../../../commomComponent/common/Loader";
import { Title } from "../../../commomComponent/common/Title";
import AddTemplateFieldForm from "./component/addTemplateFieldForm/AddTemplateFieldForm";

type props = {
  getTypeListData: Function;
  typeListData: any;
  getTemplateFieldData: Function;
  templateFieldInfo: any;
};

const AddTemplateField: FC<props> = ({
  getTypeListData,
  typeListData,
  templateFieldInfo,
  getTemplateFieldData,
}) => {
  const params = useParams();

  useEffect(() => {
    getTypeListData();
  }, []);

  useEffect(() => {
    if (params && params.id) {
      getTemplateFieldData(params.id);
    }
  }, []);

  return (
    <>
      {typeListData.loading && templateFieldInfo.loading && <Loader />}
      {typeListData.error && <ErrorMessage err={typeListData.error} />}
      {templateFieldInfo.error && (
        <ErrorMessage err={templateFieldInfo.error} />
      )}
      {typeListData.typeList.success &&
        (params.id ? templateFieldInfo.templateField.success : true) && (
          <div className="app-container container-xxl">
            <Title
              titleName={`${
                params.id ? "Update Template Field" : "Add Template Field"
              }`}
              breadcrumbClass="d-none"
              path={adminRelativePath(`${SOCIAL_TEMPLATE_FIELD_LIST_NEW}`)}
            />

            <div id="kt_account_profile_details" className="card collapse show">
              <AddTemplateFieldForm
                templateFieldData={templateFieldInfo.templateField.data}
                state={params}
                typeListData={typeListData.typeList.data}
              />
            </div>
          </div>
        )}
    </>
  );
};

const mapStateToProps = (state: any) => {
  return {
    typeListData: state.templateFieldTypeReducer,
    templateFieldInfo: state.getTemplateFieldReducer,
  };
};

const mapDispatchToProps = (dispatch: any) => {
  return {
    getTypeListData: () => dispatch(getTemplateFieldType()),
    getTemplateFieldData: (id: number) => dispatch(getTemplateField(id)),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(AddTemplateField);
