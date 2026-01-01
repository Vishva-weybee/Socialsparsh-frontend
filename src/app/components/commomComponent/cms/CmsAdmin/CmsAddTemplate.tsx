import { ErrorMessage, Field, Form, Formik } from "formik";
import * as Yup from "yup";
import { InputImage } from "../../common/InputImage/InputImage";
import { Title } from "../../common/Title";
import { CanvasModal } from "../../../pages/bot/EditBot/EditBotMobileModal/CanvasModal";
import { useEffect, useState } from "react";
import AssignTemplateToUser from "./AssignTemplateToUser";
import AssignTemplateToCategory from "./AssignTemplateToCategory";
import axios from "axios";
import { CMS_USER_IMG } from "../../../../helpers/config";
import { useNavigate, useParams } from "react-router";
import { adminRelativePath } from "../../../../helpers/relativePath";
import { CMS_TEMPALTE } from "../../../../helpers/RoutesConstant";
import clsx from "clsx";
import {
  addTemplateAction,
  getTemplateByIdAction,
  updateTemplateByIdAction,
} from "../../../../reducers/cmsReducers/cmsAdmin/cmsAdminAction";
import { connect } from "react-redux";
import { getFormData } from "../../../../helpers/helperFunction";
import {
  CANCEL,
  PLEASE_WAIT,
  SUBMIT,
} from "../../../../helpers/GlobalConstants";
import { getFont } from "../../../../reducers/socialReducers/template/templateAction";

interface props {
  addTemplateRes: any;
  addTemplate: Function;
  templateById: any;
  getTemplateById: Function;
  updateTemplateById: Function;
  updateTemplateRes: any;
  getFontDispatch: Function;
  fontListData: any;
}
const CmsAddTemplate = ({
  addTemplateRes,
  addTemplate,
  getTemplateById,
  templateById,
  updateTemplateById,
  updateTemplateRes,
  fontListData,
  getFontDispatch,
}: props) => {
  const navigate = useNavigate();
  const params = useParams();
  const [isAssignModal, setIsAssignModal] = useState < any > ({
    user: false,
    cat: false,
  });
  const [isImageUploading, setIsImageUploading] = useState(false);
  const cancelAssignUserModal = () =>
    setIsAssignModal({ ...isAssignModal, user: false });
  const confirmAssignUserModal = () =>
    setIsAssignModal({ user: true, cat: false });

  const cancelAssignCategoryModal = () =>
    setIsAssignModal({ ...isAssignModal, cat: false });
  const confirmAssignCategoryModal = () =>
    setIsAssignModal({ cat: true, user: false });

  useEffect(() => {
    if (params.id) {
      getTemplateById(params.id);
    }

    getFontDispatch();
  }, [params.id]);

  const initialValues = {
    zipDefaultFile: null,
    isGeneral: "true",
    isDefault: false,
    coverImageURL: "",
    zipFile: null,
    templateName: "",
    zipFileName: "",
    primary_Font: "",
    secondary_Font: "",
    primary_color: "#FFFFFF",
    secondary_color: "#FFFFFF",
    bg_color: "#FFFFFF",
    category: [],
    user: [],
  };

  const validationSchemaAdd = Yup.object().shape({
    templateName: Yup.string().required("Template Name is required"),
    coverImageURL: Yup.string().required("Image is required"),
    zipFile: Yup.mixed().required("Zip File is required"),
    zipDefaultFile: Yup.mixed().required("Default File is required"),
    primary_Font: Yup.mixed().required("Primary Font is required"),
    secondary_Font: Yup.mixed().required("Secondary Font is required"),
  });

  const validationSchemaEdit = Yup.object().shape({
    templateName: Yup.string().required("Template Name is required"),
    coverImageURL: Yup.string().required("Image is required"),
  });

  const onChangeFun = async (event: any, name: any, setFieldValue: any) => {
    setIsImageUploading(true);
    const formData = new FormData();
    formData.append("file", event.target.files[0]);
    try {
      const { data } = await axios.post(CMS_USER_IMG, formData);
      await setFieldValue(name, data.data);
      await setIsImageUploading(false);
    } catch (err: any) { }
  };

  const handleSubmit = (values: any, resetForm: any) => {
    const updatedValues = {
      ...values,
      category: JSON.stringify(values.category),
      user: JSON.stringify(values.user),
    };

    if (params.id) {
      updateTemplateById(values.id, getFormData(updatedValues), () => {
        navigate(adminRelativePath(CMS_TEMPALTE));
        resetForm();
      });
    } else {
      addTemplate(getFormData(updatedValues), () => {
        navigate(adminRelativePath(CMS_TEMPALTE));
        resetForm();
      });
    }
  };

  return (
    <>
      <Title
        titleName={`${params.id ? "Edit" : "Add"} Template`}
        breadcrumbClass="d-none"
      />
      <div className="card mb-5 mb-xl-10 " id="kt_profile_details_view">
        <div className="card-body">
          <Formik
            initialValues={
              params.id
                ? templateById && {
                  ...templateById.data,
                  isGeneral: `${templateById.data.isGeneral}`,
                }
                : initialValues
            }
            onSubmit={(values, resetForm) => handleSubmit(values, resetForm)}
            enableReinitialize
            validationSchema={
              params.id ? validationSchemaEdit : validationSchemaAdd
            }
          >
            {({ values, touched, errors, setFieldValue }: any) => {
              return (
                <Form>
                  <div className="row mb-6">
                    <label
                      className="col-lg-4 col-form-label fw-bold fs-6 required"
                      htmlFor={`templateName`}
                    >
                      Template Name
                    </label>
                    <div className="col-lg-8 fv-row">
                      <Field
                        type="text"
                        name={`templateName`}
                        className={`form-control form-control-lg form-control-solid input-focus-border-line ${touched["templateName"] &&
                          errors["templateName"] &&
                          "is-invalid inValidBorder"
                          }`}
                        placeholder={`Template Name`}
                      />
                      <div className="fv-plugins-message-container">
                        <ErrorMessage
                          name={`templateName`}
                          component="div"
                          className="fv-help-block"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="row mb-6">
                    <div className="col-lg-4 col-form-label fw-bold fs-6 required">
                      Zip File With Key
                    </div>
                    <div className="col-lg-8">
                      <input
                        className={`form-control form-control-lg form-control-solid ${touched["zipFile"] &&
                          errors["zipFile"] &&
                          "is-invalid inValidBorder"
                          }`}
                        type="file"
                        name={`zipFile`}
                        accept="application/zip"
                        onChange={async (event: any) => {
                          setFieldValue(`zipFile`, event.target.files[0]);
                        }}
                      />
                      <div className="fv-plugins-message-container">
                        <ErrorMessage
                          name={`zipFile`}
                          component="div"
                          className="fv-help-block"
                        />
                      </div>
                    </div>
                  </div>
                  {params.id && (
                    <div className="row mb-6">
                      <div className="col-lg-4 col-form-label fw-bold fs-6 required">
                        Zip File With Key Name
                      </div>
                      {values?.zipFileName && (
                        <div className="col-lg-8 fv-row">
                          <div className="d-flex gap-3 align-items-center justify-content-between p-4 shadow-sm rounded-2">
                            <div className="fs-6 fw-semibold text-dark text-hover-primary upload-file-name text-truncate ">
                              {values?.zipFileName}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                  <div className="row mb-6">
                    <div className="col-lg-4 col-form-label fw-bold fs-6 required">
                      Default Zip File
                    </div>
                    <div className="col-lg-8">
                      <input
                        className={`form-control form-control-lg form-control-solid ${touched["zipDefaultFile"] &&
                          errors["zipDefaultFile"] &&
                          "is-invalid inValidBorder"
                          }`}
                        type="file"
                        name={`zipDefaultFile`}
                        accept="application/zip"
                        onChange={async (event: any) => {
                          setFieldValue(
                            `zipDefaultFile`,
                            event.target.files[0]
                          );
                        }}
                      />
                      <div className="fv-plugins-message-container">
                        <ErrorMessage
                          name={`zipDefaultFile`}
                          component="div"
                          className="fv-help-block"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="row mb-6">
                    <label
                      className="col-lg-4 col-form-label fw-bold fs-6 required"
                      htmlFor={`primary_color`}
                    >
                      Primary color
                    </label>
                    <div className="col-lg-8 fv-row">
                      <Field type="color" name="primary_color" />
                      <div className="fv-plugins-message-container">
                        <ErrorMessage
                          name={`primary_color`}
                          component="div"
                          className="fv-help-block"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="row mb-6">
                    <label
                      className="col-lg-4 col-form-label fw-bold fs-6 required"
                      htmlFor={`secondary_color`}
                    >
                      Secondary Color
                    </label>
                    <div className="col-lg-8 fv-row">
                      <Field type="color" name="secondary_color" />
                      <div className="fv-plugins-message-container">
                        <ErrorMessage
                          name={`secondary_color`}
                          component="div"
                          className="fv-help-block"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="row mb-6">
                    <label
                      className="col-lg-4 col-form-label fw-bold fs-6 required"
                      htmlFor={`bg_color`}
                    >
                      Background Color
                    </label>
                    <div className="col-lg-8 fv-row">
                      <Field type="color" name="bg_color" />
                      <div className="fv-plugins-message-container">
                        <ErrorMessage
                          name={`bg_color`}
                          component="div"
                          className="fv-help-block"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="row mb-6">
                    <label
                      className="col-lg-4 col-form-label fw-bold fs-6 required"
                      htmlFor={`primary_Font`}
                    >
                      Priamry Font
                    </label>
                    <div className="col-lg-8">
                      <Field
                        as="select"
                        name={"primary_Font"}
                        className={clsx(
                          "form-control bg-transparent form-select"
                        )}
                        onChange={(e: any) => {
                          setFieldValue(`primary_Font`, e.target.value);
                        }}
                      >
                        <option value="" disabled>
                          Select Priamry Font
                        </option>
                        {fontListData?.fontList?.data?.map(
                          (font: any, i: any) => {
                            return (
                              <option key={i} value={font.name}>
                                {font.name}
                              </option>
                            );
                          }
                        )}
                      </Field>
                      <div className="fv-plugins-message-container">
                        <ErrorMessage
                          name={`primary_Font`}
                          component="div"
                          className="fv-help-block"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="row mb-6">
                    <label
                      className="col-lg-4 col-form-label fw-bold fs-6 required"
                      htmlFor={`secondary_Font`}
                    >
                      Secondary Font
                    </label>
                    <div className="col-lg-8">
                      <Field
                        as="select"
                        name={"secondary_Font"}
                        className={clsx(
                          "form-control bg-transparent form-select"
                        )}
                        onChange={(e: any) => {
                          setFieldValue(`secondary_Font`, e.target.value);
                        }}
                      >
                        <option value="" disabled>
                          Select Secondary Font
                        </option>
                        {fontListData?.fontList?.data?.map(
                          (font: any, i: any) => {
                            return (
                              <option key={i} value={font.name}>
                                {font.name}
                              </option>
                            );
                          }
                        )}
                      </Field>
                      <div className="fv-plugins-message-container">
                        <ErrorMessage
                          name={`secondary_Font`}
                          component="div"
                          className="fv-help-block"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="row mb-6">
                    <label className="col-lg-4 col-form-label fw-bold fs-6 required">
                      Template Cover Image
                    </label>
                    <div className="col-lg-8">
                      <InputImage
                        name={`coverImageURL`}
                        disabled={false}
                        setFieldValue={setFieldValue}
                        onChangeFun={onChangeFun}
                        defaultValue={values?.coverImageURL}
                      />
                      <div className="fv-plugins-message-container">
                        <ErrorMessage
                          name={`coverImageURL`}
                          component="div"
                          className="fv-help-block"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="row mb-6">
                    <label className="col-lg-4 col-form-label fw-bold fs-6">
                      Assign To
                    </label>
                    <div className="col-lg-8 fv-row ">
                      <div className="d-flex">
                        <label className="d-flex align-items-center mb-6 me-10 cursor-pointer">
                          <Field
                            type="radio"
                            name={`isGeneral`}
                            value={"true"}
                            className="form-check-input me-4 cursor-pointer"
                          />
                          <div className="d-flex align-items-center">
                            <div className="fw-bold fs-6 text-muted">
                              General
                            </div>
                          </div>
                        </label>
                        <label className="d-flex align-items-center mb-6 cursor-pointer">
                          <Field
                            type="radio"
                            name={`isGeneral`}
                            value={"false"}
                            className="form-check-input me-4 cursor-pointer"
                          />
                          <div className="d-flex align-items-center">
                            <div className="fw-bold fs-6 text-muted">
                              {" "}
                              User and Category Specific
                            </div>
                          </div>
                        </label>
                      </div>
                      {(values?.isGeneral == "false" ||
                        values?.isGeneral == false) && (
                          <>
                            <button
                              type="button"
                              className="btn btn-sm btn-primary me-4"
                              onClick={() =>
                                setIsAssignModal({ user: true, cat: false })
                              }
                            >
                              Assign User
                            </button>
                            <button
                              type="button"
                              className="btn btn-sm btn-primary"
                              onClick={() =>
                                setIsAssignModal({ cat: true, user: false })
                              }
                            >
                              Assign Category
                            </button>
                          </>
                        )}
                    </div>
                  </div>
                  <div className="row mb-6">
                    <label className="col-lg-4 col-form-label fw-bold fs-6">
                      Set as Default
                    </label>
                    <div className="col-lg-8">
                      <div className="d-flex fw-semibold ">
                        <div className="form-check form-check-custom form-check-solid me-9">
                          <Field
                            type="checkbox"
                            name="isDefault"
                            className="form-check-input"
                            id="isDefault"
                          />
                          <label
                            className="form-check-label ms-3"
                            htmlFor="isDefault"
                          >
                            isDefault
                          </label>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="d-flex justify-content-end">
                    <button
                      type="button"
                      className="btn btn-light-primary me-4"
                      onClick={() => navigate(adminRelativePath(CMS_TEMPALTE))}
                    >
                      {CANCEL}
                    </button>
                    <button
                      type="submit"
                      className="btn btn-primary"
                      disabled={
                        addTemplateRes?.loading ||
                        updateTemplateRes.loading ||
                        isImageUploading
                      }
                    >
                      {addTemplateRes?.loading ||
                        updateTemplateRes.loading ||
                        isImageUploading
                        ? PLEASE_WAIT
                        : SUBMIT}
                    </button>
                  </div>

                  <CanvasModal
                    cancelFun={cancelAssignUserModal}
                    confirmFun={confirmAssignUserModal}
                    show={isAssignModal.user}
                    onHide={cancelAssignUserModal}
                    isButtons={false}
                  >
                    <AssignTemplateToUser
                      cancelFun={cancelAssignUserModal}
                      callBack={() => { }}
                      setField={setFieldValue}
                      userById={
                        params.id ? templateById?.data?.user : values.user
                      }
                    />
                  </CanvasModal>
                  <CanvasModal
                    cancelFun={cancelAssignCategoryModal}
                    confirmFun={confirmAssignCategoryModal}
                    show={isAssignModal.cat}
                    onHide={cancelAssignCategoryModal}
                    isButtons={false}
                  >
                    <AssignTemplateToCategory
                      cancelFun={cancelAssignCategoryModal}
                      callBack={() => { }}
                      setField={setFieldValue}
                      catById={
                        params.id
                          ? templateById?.data?.category
                          : values.category
                      }
                    />
                  </CanvasModal>
                </Form>
              );
            }}
          </Formik>
        </div>
      </div>
    </>
  );
};

const mapStateToProps = (state: any) => {
  return {
    addTemplateRes: state.addTemplateReducer,
    templateById: state.getTemplateByIdReducer.res,
    updateTemplateRes: state.updateTemplateReducer,
    fontListData: state.fontFamilyReducer,
  };
};
const mapDispatchToProps = (dispatch: any) => {
  return {
    addTemplate: (details: any, callback: Function) =>
      dispatch(addTemplateAction(details, callback)),
    getTemplateById: (id: any) => dispatch(getTemplateByIdAction(id)),
    updateTemplateById: (id: any, details: any, callback: Function) =>
      dispatch(updateTemplateByIdAction(id, details, callback)),
    getFontDispatch: () => dispatch(getFont()),
  };
};
export default connect(mapStateToProps, mapDispatchToProps)(CmsAddTemplate);
