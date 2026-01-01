import { FC, useEffect, useRef, useState } from "react";
import { Field, Form, Formik } from "formik";
import {
  adminRelativePath,
  socialRelativePath,
} from "../../../../../../helpers/relativePath";
import {
  SOCIAL_HOME_NEW,
  SOCIAL_TEMPLATE_LIST_NEW,
} from "../../../../../../helpers/RoutesConstant";
import { useNavigate } from "react-router-dom";
import {
  getFormData,
  SUPPORTED_FORMATS,
  validateInputBox,
} from "../../../../../../helpers/helperFunction";
import { connect } from "react-redux";
import {
  addTemplate,
  getAllColours,
  getAllLanguages,
  getSubCategoryByMultipleCategory,
  updateTemplate,
} from "../../../../../../reducers/socialReducers/template/templateAction";
import * as Yup from "yup";
import MultiSelect from "../../../../../../helpers/CustomSelect";
import { InputImage } from "../../../../../commomComponent/common/InputImage/InputImage";
import {
  CANCEL,
  PLEASE_WAIT,
  SUBMIT,
} from "../../../../../../helpers/GlobalConstants";
import { getAllUserList } from "../../../../../../reducers/adminReducers/frameByUserId/framesByUserIdAction";

type props = {
  state: any;
  templateData: any;
  updateTemplateDispatch: any;
  addTemplateDispatch: any;
  getAllLanguagesDispatch: any;
  getAllColoursDispatch: any;
  // activeCategoryList: any;
  activeSubCategoryList: any;
  activeTagList: any;
  getAllLanguages: any;
  getAllColours: any;
  addedTemplateData: any;
  updateTemplateRes: string;
  addTemplateRes: string;
  getAllUserNames: any;
  users: any;
  // getSelectedSubCategoryDispatch: Function;
  // selectedSubCategory: any
};

interface initialObject {
  Name: string;
  // CategoryId: any;
  IsUserSpecific: boolean;
  SubCategoryCollection: any;
  // CategoryCollection: any;
  LanguageId: any;
  ColorId: any;
  TagCollection: any;
  TemplateImage?: any;
  IsActive: boolean;
  IsFree: boolean;
  Users: string[];
}

const initialValue: initialObject = {
  Name: "",
  // CategoryId: NaN,
  IsUserSpecific: false,
  SubCategoryCollection: [],
  Users: [],
  // CategoryCollection: [],
  LanguageId: NaN,
  ColorId: NaN,
  TagCollection: [],
  TemplateImage: undefined,
  IsActive: true,
  IsFree: true,
};

interface editDataObject {
  name: string;
  // categoryId: any;
  // IsSubCate: 'true; | 'false';
  SubCategoryCollection: any;
  userTemplates: any[];
  subCategories: any;
  categories: any;
  languageId: any;
  colorId: any;
  tags: any;
  TemplateImage?: any;
  isActive: boolean;
  isFree: boolean;
}

function editData(editData: editDataObject): initialObject {
  return {
    Name: editData.name,
    LanguageId: editData.languageId,
    ColorId: editData.colorId,
    TagCollection: editData?.tags?.map((tag: any) => tag.tagId),
    SubCategoryCollection: editData.subCategories?.map(
      (subCategory: any) => subCategory.subCategoryId
    ),
    Users: editData.userTemplates?.map((template: any) => template.userId),
    // SubCategoryCollection: editData.assignTypeCollection?.map(
    //   (subCategory: any) => subCategory.subCategoryId
    // ),
    IsUserSpecific: editData.userTemplates?.length > 0,
    // CategoryCollection: editData.categories?.map(
    //   (category: any) => category.categoryId
    // ),
    TemplateImage: null,
    IsActive: editData.isActive,
    IsFree: editData.isFree,
  };
}

interface formObject {
  [key: string]: any;
}

interface assignedModel {
  type: "subCate" | "user";
  data: any;
}

const AddTemplateForm: FC<props> = ({
  state,
  templateData,
  // activeCategoryList,
  activeSubCategoryList,
  activeTagList,
  addTemplateDispatch,
  updateTemplateDispatch,
  getAllLanguagesDispatch,
  getAllLanguages,
  getAllColoursDispatch,
  getAllColours,
  addedTemplateData,
  updateTemplateRes,
  addTemplateRes,
  getAllUserNames,
  users,
  // selectedSubCategory,
  // getSelectedSubCategoryDispatch,
}) => {
  const fileRef = useRef<formObject>();
  const navigate = useNavigate();
  const imageWidthAndHeight = (provideFile: any) => {
    // take the given file (which should be an image) and return the width and height
    const imgDimensions: any = { width: null, height: null };

    return new Promise((resolve) => {
      const reader = new FileReader();

      reader.readAsDataURL(provideFile);
      reader.onload = function () {
        const img = new Image();
        img.src = provideFile && reader.result;

        img.onload = function () {
          imgDimensions.width = img.width;
          imgDimensions.height = img.height;

          resolve(imgDimensions);
        };
      };
    });
  };

  const [selectedValue, setSelectedValue] = useState(
    templateData?.categories?.map((category: any) => category.categoryId) || ""
  );

  Yup.addMethod(Yup.mixed, "imageDimensionCheck", function () {
    return this.test(
      "image-width-height-check",
      "Upload image of valid format or 1:1",
      async function (value: any) {
        const { path, createError } = this;

        if (value) {
          const imgDimensions: any = await imageWidthAndHeight(value);
          if (!SUPPORTED_FORMATS.includes(value?.type)) {
            return createError({
              path,
              message: `Invalid file format selection, only jpg, jpeg, png file allowed`,
            });
          }

          if (imgDimensions.width !== imgDimensions.height) {
            return createError({
              path,
              message: `Upload image of 1:1`,
            });
          }
        }
        return true;
      }
    );
  });
  const validateFun = Yup.object().shape({
    Name: Yup.string().required("Template Name is Required"),
    LanguageId: Yup.number().required().typeError("Language is Required"),
    ColorId: Yup.number().required().typeError("Color is Required"),
    // TagCollection: Yup.array()
    //   .min(1, "Tag is Required")
    //   .required("Select at least one Tag"),
    SubCategoryCollection: Yup.array()
      .min(1, "Category is Required")
      .required("Select at least one SubCategory"),

    TemplateImage: (Yup as any)
      .mixed()
      .nullable()
      .test("required", "Template Image is Required", (value: any) => {
        let req: any;
        if (state.id) {
          req = true;
        }
        if (value) {
          req = true;
        }
        return req;
      })
      .imageDimensionCheck(),
  });

  useEffect(() => {
    getAllLanguagesDispatch();
    getAllColoursDispatch();
    getAllUserNames();
  }, []);

  return (
    <>
      <Formik
        enableReinitialize
        initialValues={state.id ? editData(templateData) : initialValue}
        validationSchema={validateFun}
        onSubmit={async (values) => {
          let submitData = {
            ...values,
            TagCollection: values.TagCollection.join(","),
            SubCategoryCollection: values.SubCategoryCollection.join(","),
            Users: values.Users.join(","),
            IsUserSpecific: values.IsUserSpecific,
            ColorId: parseInt(values.ColorId),
            LanguageId: parseInt(values.LanguageId),
          };
          if (!state.id) {
            await addTemplateDispatch(getFormData(submitData), navigate);
          }
          if (state.id) {
            await updateTemplateDispatch(submitData, state.id, navigate);
          }
        }}
      >
        {({ errors, touched, isSubmitting, setFieldValue, values }) => {
          return (
            <Form noValidate className="form">
              <div className="card-body border-top p-9">
                {/* Template Name */}
                <div className="row mb-6">
                  <label className="col-lg-4 col-form-label fw-bold fs-6 required">
                    Template Name
                  </label>

                  <div className="col-lg-8 fv-row">
                    <Field
                      type="text"
                      className={`form-control form-control-lg form-control-solid input-focus-border-line ${
                        touched.Name &&
                        errors.Name &&
                        "is-invalid inValidBorder"
                      }`}
                      placeholder="Template Name"
                      id="Name"
                      name="Name"
                    />
                    {touched.Name && errors.Name && (
                      <div className="fv-plugins-message-container">
                        <div className="fv-help-block">
                          <span role="alert">{errors.Name}</span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Template Image */}
                <div className="row mb-6">
                  <label className="col-lg-4 col-form-label fw-bold fs-6 required">
                    Template Image
                  </label>

                  <div className="col-lg-8 fv-row">
                    <InputImage
                      name="TemplateImage"
                      validate={validateInputBox}
                      setFieldValue={setFieldValue}
                      refrence={fileRef}
                      disabled={false}
                      defaultValue={templateData?.templateImageURL}
                    />

                    {touched.TemplateImage && errors.TemplateImage && (
                      <div className="fv-plugins-message-container">
                        <div className="fv-help-block">
                          <span role="alert">
                            <>{errors.TemplateImage}</>
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Sub category */}
                <div className="row mb-6">
                  <label className="col-lg-4 col-form-label fw-bold fs-6 required">
                    Category
                  </label>
                  <div className="col-lg-8 fv-row">
                    <Field
                      name="SubCategoryCollection"
                      id="SubCategoryCollection"
                      placeholder={"Select Category"}
                      className={`w-100 p-4 rounded-3 bg-gray-100 input-focus-border-line ${
                        touched.SubCategoryCollection &&
                        errors.SubCategoryCollection
                          ? "is-invalid inValidBorder"
                          : "border-0"
                      }`}
                      isMulti={true}
                      component={MultiSelect}
                      options={activeSubCategoryList.map(
                        (subcategoryInfo: any) => ({
                          value: subcategoryInfo.id,
                          label: subcategoryInfo.name,
                        })
                      )}
                      onChange={(selectedOptions: any) => {
                        setFieldValue(
                          "SubCategoryCollection",
                          selectedOptions.length
                            ? selectedOptions.map((item: any) => item.value)
                            : []
                        );
                      }}
                    />
                    {touched.SubCategoryCollection &&
                      errors.SubCategoryCollection && (
                        <div className="fv-plugins-message-container">
                          <div className="fv-help-block">
                            <span role="alert">
                              <>{errors.SubCategoryCollection}</>
                            </span>
                          </div>
                        </div>
                      )}
                  </div>
                </div>
                {/* User */}
                <div className="row mb-6">
                  <label className="col-lg-4 col-form-label fw-bold fs-6">
                    User
                  </label>
                  <div className="col-lg-8 fv-row">
                    <Field
                      name="Users"
                      id="Users"
                      placeholder={"Select User"}
                      className={`w-100 p-4 rounded-3 bg-gray-100 input-focus-border-line ${
                        touched.Users && errors.Users
                          ? "is-invalid inValidBorder"
                          : "border-0"
                      }`}
                      isMulti={true}
                      component={MultiSelect}
                      options={users.userList.data?.map((user: any) => ({
                        value: user.applicationUserId,
                        label: user.value,
                      }))}
                      onChange={(selectedOptions: any) => {
                        setFieldValue(
                          "Users",
                          selectedOptions.length
                            ? selectedOptions.map((item: any) => item.value)
                            : []
                        );
                        setFieldValue(
                          "IsUserSpecific",
                          selectedOptions.length > 0
                        );
                      }}
                    />
                  </div>
                </div>

                {/* Tags */}
                <div className="row mb-6">
                  <label className="col-lg-4 col-form-label fw-bold fs-6">
                    Tags
                  </label>

                  <div className="col-lg-8 fv-row">
                    <Field
                      name="TagCollection"
                      id="TagCollection"
                      placeholder="Select Tags"
                      className={`w-100 p-4 rounded-3 bg-gray-100 input-focus-border-line ${
                        touched.TagCollection && errors.TagCollection
                          ? "is-invalid inValidBorder"
                          : "border-0"
                      }`}
                      isMulti={true}
                      component={MultiSelect}
                      options={activeTagList.map((tagInfo: any) => ({
                        value: tagInfo.id,
                        label: tagInfo.name,
                      }))}
                      onChange={(selectedOptions: any) => {
                        setFieldValue(
                          "TagCollection",
                          selectedOptions.length
                            ? selectedOptions.map((item: any) => item.value)
                            : []
                        );
                      }}
                    />

                    {touched.TagCollection && errors.TagCollection && (
                      <div className="fv-plugins-message-container">
                        <div className="fv-help-block">
                          <span role="alert">
                            <>{errors.TagCollection}</>
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Language */}
                <div className="row mb-6">
                  <label className="col-lg-4 col-form-label fw-bold fs-6 required">
                    Language
                  </label>
                  <div className="col-lg-8 fv-row">
                    <Field
                      as="select"
                      name="LanguageId"
                      id="LanguageId"
                      className={`form-select form-select-solid form-control-lg input-focus-border-line ${
                        touched.LanguageId && errors.LanguageId
                          ? "is-invalid inValidBorder"
                          : "border-0"
                      }`}
                    >
                      <option value={NaN} disabled>
                        Choose Language
                      </option>
                      {getAllLanguages?.allLanguages?.data?.map(
                        (languageInfo: any, index: number) => (
                          <option key={index} value={languageInfo.id}>
                            {languageInfo.name}
                          </option>
                        )
                      )}
                    </Field>
                    {touched.LanguageId && errors.LanguageId && (
                      <div className="fv-plugins-message-container">
                        <div className="fv-help-block">
                          <span role="alert">
                            <>{errors.LanguageId}</>
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Colour */}
                <div className="row mb-6">
                  <label className="col-lg-4 col-form-label fw-bold fs-6 required">
                    Color
                  </label>

                  <div className="col-lg-8 fv-row">
                    <Field
                      as="select"
                      name="ColorId"
                      id="ColorId"
                      className={`form-select form-select-solid form-control-lg input-focus-border-line ${
                        touched.ColorId && errors.ColorId
                          ? "is-invalid inValidBorder"
                          : "border-0"
                      }`}
                    >
                      <option value={NaN} disabled>
                        Choose Color
                      </option>
                      {getAllColours?.allColours?.data?.map(
                        (colorInfo: any, index: number) => {
                          return (
                            <option key={index} value={colorInfo.id}>
                              {colorInfo.name}
                            </option>
                          );
                        }
                      )}
                    </Field>
                    {touched.ColorId && errors.ColorId && (
                      <div className="fv-plugins-message-container">
                        <div className="fv-help-block">
                          <span role="alert">
                            <>{errors.ColorId}</>
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Set Active & IsFree */}
                <div className="row mb-6">
                  <label className="col-lg-4"></label>
                  <div className="col-lg-8 fv-row">
                    <div className="d-flex gap-4">
                      <div className="col-lg-4">
                        <div className="form-check form-check-custom form-check-solid">
                          <Field
                            type="checkbox"
                            className="form-check-input"
                            name="IsActive"
                            id="IsActive"
                          />
                          <label className="form-check-label fw-bold">
                            Set Active
                          </label>
                        </div>
                      </div>
                      <div className="col-lg-4">
                        <div className="form-check form-check-custom form-check-solid">
                          <Field
                            type="checkbox"
                            className="form-check-input"
                            name="IsFree"
                            id="IsFree"
                          />
                          <label className="form-check-label fw-bold">
                            Is Free
                          </label>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="d-flex justify-content-end py-6 px-6 gap-3">
                <button
                  type="reset"
                  className="btn btn-light btn-active-light-primary"
                  onClick={() =>
                    navigate(adminRelativePath(`${SOCIAL_TEMPLATE_LIST_NEW}`))
                  }
                >
                  {CANCEL}
                </button>
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={isSubmitting}
                >
                  {!isSubmitting && SUBMIT}
                  {isSubmitting && (
                    <span
                      className="indicator-progress"
                      style={{ display: "block" }}
                    >
                      {PLEASE_WAIT}
                    </span>
                  )}
                </button>
              </div>
            </Form>
          );
        }}
      </Formik>
    </>
  );
};
const mapStateToProps = (state: any) => {
  return {
    getAllLanguages: state.getAllLanguagesReducer,
    getAllColours: state.getAllColoursReducer,
    addTemplateRes: state.templateReducer.error,
    updateTemplateRes: state.updateTemplateReducer.error,
    selectedSubCategory: state.getSelectedSubCategoryReducer,

    users: state.assignFrameToUserReducer,
  };
};

const mapDispatchToProps = (dispatch: any) => {
  return {
    addTemplateDispatch: (formData: object, callback: Function) =>
      dispatch(addTemplate(formData, callback)),
    updateTemplateDispatch: (
      formData: object,
      id: number,
      callback: Function
    ) => dispatch(updateTemplate(formData, id, callback)),
    getAllLanguagesDispatch: () => dispatch(getAllLanguages()),
    getAllColoursDispatch: () => dispatch(getAllColours()),
    getSelectedSubCategoryDispatch: (ids: string) =>
      dispatch(getSubCategoryByMultipleCategory(ids)),

    getAllUserNames: () => dispatch(getAllUserList()),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(AddTemplateForm);
