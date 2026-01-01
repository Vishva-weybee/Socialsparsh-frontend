import { FC, useEffect } from "react";
import { connect } from "react-redux";
import {
  addCategory,
  getCategory,
  updateCategory,
} from "../../../../reducers/socialReducers/category/categoryAction";
import { useParams } from "react-router-dom";
import Loader from "../../../commomComponent/common/Loader";
import AddCategoryForm from "./AddCategoryForm";
import { Title } from "../../../commomComponent/common/Title";
import ErrorMessage from "../../../../helpers/ErrorMessage";
import {
  adminRelativePath,
  socialRelativePath,
} from "../../../../helpers/relativePath";
import {
  SOCIAL_CATEGORY_LIST,
  SOCIAL_HOME_NEW,
} from "../../../../helpers/RoutesConstant";

const FORM_DATA = [
  {
    label: "Category Name",
    type: "text",
    className:
      "form-control form-control-lg form-control-solid mb-3 mb-lg-0 w-100",
    placeholder: "Category name",
    value: "",
    id: "name",
    name: "name",
  },
  {
    label: "Description",
    type: "text",
    className:
      "form-control form-control-lg form-control-solid mb-3 mb-lg-0 w-100",
    placeholder: "Description",
    value: "",
    id: "description",
    name: "description",
  },
  {
    label: "Category Image",
    type: "file",
    className:
      "form-control form-control-lg form-control-solid mb-3 mb-lg-0 w-100",
    id: "categoryImage",
    name: "categoryImage",
  },
  {
    label: "Date",
    type: "date",
    className:
      "form-control form-control-lg form-control-solid mb-3 mb-lg-0 w-100",
    placeholder: "",
    value: "",
    id: "eventDate",
    name: "eventDate",
  },
];

type props = {
  addCategoryDispatch: Function;
  categoryInfo: any;
  getCategoryData: Function;
  updateCategoryData: Function;
  updateCategoryRes: string;
  addCategoryRes: string;
};

const AddCategory: FC<props> = ({
  addCategoryDispatch,
  updateCategoryData,
  getCategoryData,
  categoryInfo,
  updateCategoryRes,
  addCategoryRes,
}) => {
  const params = useParams();

  useEffect(() => {
    async function getData() {
      if (params && params.id) {
        await getCategoryData(params.id);
      }
    }
    getData();
  }, []);
  if (params.id && categoryInfo.loading) {
    return <Loader fullScreen />;
  }

  return (
    <>
      {params.id && categoryInfo.error && (
        <ErrorMessage err={categoryInfo.error} />
      )}
      {(params.id ? categoryInfo.category.success : true) && (
        <div className="app-container container-xxl">
          {/* <div className="pb-4">
                        <span className="head3">{params.id ? "Update Category" : "New Category"}</span>
                        <Breadcrumbs />
                    </div> */}
          <Title
            titleName={`${params.id ? "Update Category" : "Add Category"}`}
            breadcrumbClass="d-none"
            path={adminRelativePath(`${SOCIAL_CATEGORY_LIST}`)}
          />
          {/* <div className="card-body container-xl  form-component-parent shadow">
                        <div className="form-inside card"> */}
          <div id="kt_account_profile_details" className="card collapse show">
            <AddCategoryForm
              updateCategoryData={updateCategoryData}
              addCategoryDispatch={addCategoryDispatch}
              categoryData={params.id && categoryInfo.category.data}
              params={params}
              FORM_DATA={FORM_DATA}
              submitRes={params.id ? updateCategoryRes : addCategoryRes}
            />
          </div>
          {/* </div> */}
          {/* </div> */}
        </div>
      )}
    </>
  );
};

const mapStateToProps = (state: any) => {
  return {
    categoryInfo: state.getCategoryReducer,
    addCategoryRes: state.categoryReducer.error,
    updateCategoryRes: state.updateCategoryReducer.error,
  };
};

const mapDispatchToProps = (dispatch: any) => {
  return {
    addCategoryDispatch: (data: object, callback: Function) =>
      dispatch(addCategory(data, callback)),
    getCategoryData: (id: number) => dispatch(getCategory(id)),
    updateCategoryData: (formData: object, id: number, callback: Function) =>
      dispatch(updateCategory(formData, id, callback)),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(AddCategory);
