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
  SOCIAL_TEMPLATE_LIST_NEW,
} from "../../../../helpers/RoutesConstant";
import {
  getActiveCategory,
  getActiveSubCategory,
  getActiveTag,
  getAllColours,
  getSubCategoryByMultipleCategory,
  getTemplate,
} from "../../../../reducers/socialReducers/template/templateAction";
import Loader from "../../../commomComponent/common/Loader";
import { Title } from "../../../commomComponent/common/Title";
import AddTemplateForm from "./component/addTemplateForm/AddTemplateForm";

type props = {
  // activeCategoryList: any;
  activeSubCategoryList: any;
  // getAllLanguages: any;
  activeTagList: any;
  // getActiveCategoryDispatch: Function;
  getActiveSubCategoryDispatch: Function;
  getSelectedSubCategoryDispatch: Function;
  getActiveTagDispatch: Function;
  getTemplateDataDispatch: Function;
  templateInfo: any;
  addedTemplateData: any;
};

const AddTemplate: FC<props> = ({
  getActiveTagDispatch,
  // getActiveCategoryDispatch,
  getActiveSubCategoryDispatch,
  getSelectedSubCategoryDispatch,
  // activeCategoryList,
  activeSubCategoryList,
  // getAllLanguages,
  activeTagList,
  getTemplateDataDispatch,
  templateInfo,
  addedTemplateData,
}) => {
  const params = useParams();

  useEffect(() => {
    getActiveTagDispatch();
    // getActiveCategoryDispatch();
    getActiveSubCategoryDispatch();
  }, []);

  useEffect(() => {
    async function getData() {
      if (params && params.id) {
        getTemplateDataDispatch(params.id);
      }
    }
    getData();
  }, []);

  if (
    activeTagList.loading ||
    activeSubCategoryList.loading ||
    templateInfo.loading
  ) {
    return <Loader fullScreen />;
  }
  if (
    activeTagList.error ||
    activeSubCategoryList.error ||
    (params.id && templateInfo.error)
  ) {
    return (
      <>
        {activeTagList.error && <ErrorMessage err={activeTagList.error} />}
        {activeSubCategoryList.error && (
          <ErrorMessage err={activeSubCategoryList.error} />
        )}
        {/* {getAllLanguages.error && <ErrorMessage err={getAllLanguages.error} />} */}
        {params.id && templateInfo.error && (
          <ErrorMessage err={templateInfo.error} />
        )}
      </>
    );
  }
  return (
    <>
      {activeTagList.activeTag.success &&
        activeSubCategoryList.activeSubCategory.success &&
        (params.id ? true : true) && (
          <div className="app-container container-xxl">
            {/* <div className="pb-4">
              <span className="head3">{params.id ? "Update Template" : "New Template"}</span>
              <Breadcrumbs />
            </div> */}
            <Title
              titleName={`${params.id ? "Update Template" : "New Template"}`}
              breadcrumbClass="d-none"
              path={adminRelativePath(`${SOCIAL_TEMPLATE_LIST_NEW}`)}
            />

            <div id="kt_account_profile_details" className="card collapse show">
              <AddTemplateForm
                templateData={params.id && templateInfo?.template}
                state={params}
                activeTagList={activeTagList.activeTag.data}
                // activeCategoryList={activeCategoryList.activeCategory.data}
                activeSubCategoryList={
                  activeSubCategoryList.activeSubCategory.data
                }
                addedTemplateData={addedTemplateData}
              />
            </div>
          </div>
        )}
    </>
  );
};

const mapStateToProps = (state: any) => {
  return {
    activeTagList: state.getActiveTagReducer,
    // activeCategoryList: state.getActiveCategoryReducer,
    activeSubCategoryList: state.getActiveSubCategoryReducer,
    // getAllLanguages: state.getAllLanguagesReducer,
    getAllColours: state.getAllColoursReducer,
    templateInfo: state.getTemplateReducer,
    addedTemplateData: state.templateReducer,
    selectedSubCategory: state.getSelectedSubCategoryReducer,
  };
};

const mapDispatchToProps = (dispatch: any) => {
  return {
    getActiveTagDispatch: () => dispatch(getActiveTag()),
    // getActiveCategoryDispatch: () => dispatch(getActiveCategory()),
    getActiveSubCategoryDispatch: () => dispatch(getActiveSubCategory()),
    getSelectedSubCategoryDispatch: (ids: string) =>
      dispatch(getSubCategoryByMultipleCategory(ids)),
    getAllColoursDispatch: () => dispatch(getAllColours()),
    getTemplateDataDispatch: (id: number) => dispatch(getTemplate(id)),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(AddTemplate);
