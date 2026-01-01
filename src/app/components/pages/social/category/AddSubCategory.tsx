import { FC, useEffect } from "react";
import { connect } from "react-redux";
import {
  addSubCategory,
  getSubCategory,
  updateSubCategory,
} from "../../../../reducers/socialReducers/category/categoryAction";
import Loader from "../../../commomComponent/common/Loader";
import { getActiveCategory } from "../../../../reducers/socialReducers/template/templateAction";
import AddSubCategoryForm from "./AddSubCategoryForm";
import { useParams } from "react-router-dom";
import { Title } from "../../../commomComponent/common/Title";
import ErrorMessage from "../../../../helpers/ErrorMessage";
import {
  SOCIAL_HOME_NEW,
  SOCIAL_SUB_CATEGORY_LIST,
} from "../../../../helpers/RoutesConstant";
import {
  adminRelativePath,
  socialRelativePath,
} from "../../../../helpers/relativePath";

const FORM_DATA = [
  {
    label: "Sub Category Name",
    type: "text",
    className:
      "form-control form-control-lg form-control-solid mb-3 mb-lg-0 w-100",
    placeholder: "Sub-Category name",
    value: "",
    id: "name",
    name: "name",
  },
  {
    label: "CategoryID",
    className:
      "form-control form-control-lg form-control-solid mb-3 mb-lg-0 w-100",
    value: NaN,
    id: "categoryId",
    name: "categoryId",
  },
  {
    label: "Sub Category Image",
    type: "file",
    className:
      "form-control form-control-lg form-control-solid mb-3 mb-lg-0 w-100",
    id: "subCategoryImage",
    name: "subCategoryImage",
  },
  {
    label: "Event Date",
    type: "date",
    className:
      "form-control form-control-lg form-control-solid mb-3 mb-lg-0 w-100",
    placeholder: "",
    value: "",
    id: "eventDate",
    name: "eventDate",
  },
  {
    label: "End Date",
    type: "date",
    className:
      "form-control form-control-lg form-control-solid mb-3 mb-lg-0 w-100",
    placeholder: "",
    value: "",
    id: "endDate",
    name: "endDate",
  },
];

type props = {
  addSubCategoryDispatch: Function;
  updateSubCategoryData: Function;
  getSubCategoryData: Function;
  subCategoryInfo: any;
  getActiveCategoryDispatch: Function;
  activeCategoryList: any;
  updateSubCategoryRes: string;
  addSubCategoryRes: string;
};

const AddSubCategory: FC<props> = ({
  addSubCategoryDispatch,
  updateSubCategoryData,
  getSubCategoryData,
  subCategoryInfo,
  getActiveCategoryDispatch,
  activeCategoryList,
  updateSubCategoryRes,
  addSubCategoryRes,
}) => {
  const params = useParams();

  useEffect(() => {
    async function getData() {
      if (params && params.id) {
        await getSubCategoryData(params.id);
      }
    }
    getData();
    getActiveCategoryDispatch();
  }, []);
  if (activeCategoryList.loading && params.id && subCategoryInfo.loading)
    return <Loader fullScreen />;
  return (
    <>
      {activeCategoryList.error && params.id && subCategoryInfo.error && (
        <ErrorMessage err={subCategoryInfo.error} />
      )}
      {(params.id ? subCategoryInfo.subCategory.success : true) &&
        activeCategoryList.activeCategory.success && (
          <div className="app-container container-xxl">
            {/* <div className="pb-4">
            <span className="head3">{params.id ? "Update Sub-Category" : "Add Sub-Category"}</span>
            <Breadcrumbs />
          </div> */}
            <Title
              titleName={`${
                params.id ? "Update Sub Category" : "Add Sub Category"
              }`}
              breadcrumbClass="d-none"
              path={adminRelativePath(`${SOCIAL_SUB_CATEGORY_LIST}`)}
            />
            {/* <div className="card-body container-xl  form-component-parent shadow">
                        <div className="form-inside card"> */}
            <div id="kt_account_profile_details" className="card collapse show">
              <AddSubCategoryForm
                updateSubCategoryData={updateSubCategoryData}
                addSubCategoryDispatch={addSubCategoryDispatch}
                subCategoryData={params.id && subCategoryInfo.subCategory.data}
                activeCategoryList={activeCategoryList.activeCategory.data}
                params={params}
                FORM_DATA={FORM_DATA}
                submitRes={params.id ? updateSubCategoryRes : addSubCategoryRes}
              />
            </div>
            {/* </div>
                    </div> */}
          </div>
        )}
    </>
  );
};

const mapStateToProps = (state: any) => {
  return {
    subCategoryInfo: state.getSubCategoryReducer,
    activeCategoryList: state.getActiveCategoryReducer,
    addSubCategoryRes: state.subCategoryReducer.error,
    updateSubCategoryRes: state.updateSubCategoryReducer.error,
  };
};
const mapDispatchToProps = (dispatch: any) => {
  return {
    addSubCategoryDispatch: (formData: object, callback: Function) =>
      dispatch(addSubCategory(formData, callback)),
    getSubCategoryData: (id: number) => dispatch(getSubCategory(id)),
    updateSubCategoryData: (formData: object, id: number, callback: Function) =>
      dispatch(updateSubCategory(formData, id, callback)),
    getActiveCategoryDispatch: () => dispatch(getActiveCategory()),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(AddSubCategory);
