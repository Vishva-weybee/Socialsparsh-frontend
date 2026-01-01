import { useEffect, useRef, useState } from "react";
import { connect } from "react-redux";
import {
  addCustomPageAction,
  deleteCustomPageAction,
  getCustomPageByIdAction,
  getCustomPagesAction,
  getDetailsAction,
} from "@reducers/cmsReducers/websiteForm/websiteFormAction";
import * as Yup from "yup";
import React from "react";
import { isEmpty } from "lodash";
import { Modal } from "react-bootstrap";
import { KTSVG } from "@src/_metronic/helpers";
import { ErrorMessage, Field, Formik } from "formik";
import { CKEditor } from "@ckeditor/ckeditor5-react";
import Editor from "ckeditor5-custom-build";
import { ckEditorToolbar } from "@src/app/helpers/variables/web/webVariable";
import { SAVING } from "@helpers/GlobalConstants";
import Loader from "@components/commomComponent/common/Loader";
import Ai from "@components/commomComponent/common/Ai";
import {
  getBrandInfoAction,
  getUserLocationAction,
} from "@src/app/reducers/onBoardingReducers/onboardingAction";
import {
  getCommaSeparatedString,
  getNCharacters,
  scrollToTarget,
  setSlug,
  stripHtml,
} from "@src/app/helpers/helperFunction";
import SeoFields from "./SeoFields";
import { CanvasModal } from "@src/app/components/pages/bot/EditBot/EditBotMobileModal/CanvasModal";
import { MyCustomUploadAdapterPlugin } from "@src/app/components/MyUploadAdapter";
import CustomCard from "./CustomCard";
// import Editor from "@components/editor/ckeditor";

export interface props {
  deleteCustomPage: Function;
  addCustomPage: Function;

  getCustomPage: Function;
  loadingCustomPage: boolean;
  customPage: any;
  errCustomPage: any;

  getCustomPageById: Function;
  customById: any;
  getDetails: Function;

  adding: boolean;
  deleting: boolean;
  brandInfo: any;
  getBrandInfo: Function;
  getUserLocation: Function;
  locationList: any;

  loading: boolean;
}

const Custom: React.FC<props> = ({
  getCustomPage,
  deleteCustomPage,
  addCustomPage,
  errCustomPage,
  loadingCustomPage,
  customPage,
  getCustomPageById,
  customById,
  getDetails,
  adding,
  deleting,
  brandInfo,
  getBrandInfo,
  getUserLocation,
  locationList,
  loading,
}) => {
  const [disableInput, setDisableInput] = useState();
  const [showForm, setShowForm] = useState(false);
  const [edit, setEdit] = useState(false);
  const customFormRef: any = useRef(null);
  const [submitCount, setSubmitCount] = useState(0);
  const editorRef = useRef<any>(null);
  
  useEffect(() => {
    getBrandInfo();
    getUserLocation();
    getCustomPage();
  }, []);

  // Cleanup editor on unmount
  useEffect(() => {
    return () => {
      // CKEditor React wrapper handles destroy via Watchdog. Avoid double-destroy.
    };
  }, []);

  const validationSchema = Yup.object().shape({
    customPageSlug: Yup.string().required("Page Slug is required"),
    customPageTitle: Yup.string().trim().required("Page Title is required"),
    pageData: Yup.string().trim().required("Page Description is required"),
  });

  const handleSubmit = (values: any, resetForm: any) => {
    addCustomPage(values, () => {
      getCustomPage();
      setShowForm(false);
      resetForm();
      setEdit(false);
      getDetails();
    });
  };

  const onAdd = () => {
    setShowForm(true);
    setEdit(false);
  };

  const onClose = () => {
    setShowForm(false);
  };

  const onEdit = async (id: any) => {
    setEdit(true);
    setShowForm(true);
    await getCustomPageById(id);
    await scrollToTarget(customFormRef);
  };

  const onDelete = (id: any) => {
    deleteCustomPage(id, () => {
      getCustomPage();
      getDetails();
    });
  };

  const initialValues = {
    pageData: "",
    onHeader: false,
    onFooter: false,
    customPageTitle: "",
    customPageDescription: "",
    customPageSlug: "",
    customPageKeyWord: "",
  };

  return (
    <>
      <div>
        <div className="d-flex justify-content-between mb-6 align-items-center  mt-3">
          <h3 className="card-title align-items-start flex-column m-0">
            <span className="card-label fw-bold fs-3 mb-1">Custom Pages</span>
          </h3>
          <div className="card-toolbar">
            <button
              type="button"
              className="btn btn-sm btn-light-primary"
              onClick={onAdd}
            >
              <KTSVG
                path="/media/icons/duotune/arrows/arr075.svg"
                className="svg-icon-3"
              />
              Add Custom Page
            </button>
          </div>
        </div>

        <div>
          <CanvasModal
            cancelFun={onClose}
            cancelBtn="Close"
            show={showForm}
            onHide={onClose}
            isButtons={false}
            // scrollable={true}
            dialogClassName="modal-lg"
          >
            <Modal.Header closeButton>
              <Modal.Title>
                <div className="modal-title h4">
                  {`${edit ? "Edit" : "Add"}`} Custom Page
                </div>
              </Modal.Title>
            </Modal.Header>

            <Modal.Body>
              <>
                {loading ? (
                  <Loader />
                ) : (
                  <Formik
                    initialValues={
                      edit ? customById && customById : initialValues
                    }
                    enableReinitialize
                    validationSchema={validationSchema}
                    onSubmit={(values, { resetForm }) => {
                      handleSubmit(values, resetForm);
                    }}
                    validateOnBlur={submitCount > 0 ? true : false}
                    validateOnChange={submitCount > 0 ? true : false}
                  >
                    {({
                      values,
                      setFieldValue,
                      setTouched,
                      touched,
                      errors,
                      setFieldError,
                      submitForm,
                      submitCount,
                    }) => {
                      return (
                        (
                          <div className="" ref={customFormRef}>
                            <fieldset disabled={adding}>
                              <div className="row mb-6">
                                <label
                                  className="col-lg-4 col-form-label fw-bold fs-6 required"
                                  htmlFor={`customPageTitle`}
                                >
                                  Page Title
                                </label>
                                <div className="col-lg-8 fv-row">
                                  <Field
                                    autoFocus
                                    type="text"
                                    name={`customPageTitle`}
                                    className={`form-control form-control-lg form-control-solid input-focus-border-line ${
                                      touched["customPageTitle"] &&
                                      errors["customPageTitle"] &&
                                      "is-invalid inValidBorder"
                                    }`}
                                    placeholder={`Page Title`}
                                    disabled={disableInput}
                                    onChange={(e: any) => {
                                      setFieldError("customPageTitle", "");
                                      setFieldValue(
                                        `customPageTitle`,
                                        e.target.value
                                      );
                                      setFieldValue(
                                        "customPageSlug",
                                        setSlug(e.target.value)
                                      );
                                    }}
                                  />
                                  <div className="fv-plugins-message-container">
                                    <ErrorMessage
                                      name={`customPageTitle`}
                                      component="div"
                                      className="fv-help-block"
                                    />
                                  </div>
                                </div>
                              </div>
                              <div className="richtext-editor-demo row mb-6">
                                {/* <label className="col-lg-4 col-form-label fw-bold fs-6 required">
                                  Custom Page
                                </label> */}
                                <div className="col-lg-12 fv-row">
                                  <div style={{ position: "relative" }}>
                                    <CKEditor
                                      // @ts-ignore
                                      editor={Editor}
                                      data={values?.pageData}
                                      onChange={(event, editor) => {
                                        const data = editor.getData();
                                        setFieldValue(`pageData`, data);
                                      }}
                                      config={{
                                        toolbar: ckEditorToolbar,
                                      }}
                                      onReady={(editor) => {
                                        editorRef.current = editor;
                                        // Apply upload adapter
                                        MyCustomUploadAdapterPlugin(editor);
                                      }}
                                      onBlur={() => {
                                        setFieldValue(
                                          "customPageDescription",
                                          stripHtml(values.pageData)
                                        );
                                      }}
                                    />
                                    <Ai
                                      callback={(
                                        e: string,
                                        meta_keywords: string
                                      ) => {
                                        if (e.length > 0) {
                                          setFieldValue(
                                            "pageData",
                                            e.replace(/(?:\r\n|\r|\n)/g, "<br>")
                                          );
                                          setFieldValue(
                                            "customPageDescription",
                                            getNCharacters(e, 160)
                                          );
                                        }
                                        meta_keywords?.length > 0 &&
                                          setFieldValue(
                                            "customPageKeyWord",
                                            meta_keywords
                                          );
                                      }}
                                      dataLossConfirm={
                                        !isEmpty(values?.pageData)
                                      }
                                      style={{
                                        bottom: 0,
                                        right: 0,
                                        position: "absolute",
                                      }}
                                      data={{
                                        context:
                                          values?.customPageTitle +
                                          " web Page Content",
                                        // one_line_explain:
                                        //   brandInfo?.data
                                        //     ?.siteOneLineDescription,
                                        // company_type:
                                        //   brandInfo?.data?.businessType,
                                        // company_name:
                                        //   brandInfo?.data?.companyName,
                                        total_number_of_words: 400,
                                        // keywords:
                                        //   brandInfo?.data?.primary_keyword.join(
                                        //     ", "
                                        //   ),
                                        number_of_paragraphs: 5,
                                        // location: getCommaSeparatedString(
                                        //   locationList?.data,
                                        //   "name"
                                        // ),
                                        number_of_keywords: 5,
                                        custom_page: 1,
                                      }}
                                      field={[
                                        {
                                          name: "extra_details",
                                          type: "textarea",
                                          placeholder: `Add More Details which you want to add in your custom page.`,
                                          rows: 6,
                                        },
                                      ]}
                                      previewEdit={true}
                                      validateCallback={() => {
                                        setFieldError(
                                          "customPageTitle",
                                          "Name is Required"
                                        );
                                        setTouched(
                                          { customPageTitle: true },
                                          true
                                        );
                                      }}
                                      isValidationNeeded={
                                        values?.customPageTitle === "" ||
                                        values?.customPageTitle === undefined
                                      }
                                    />
                                  </div>
                                  <div className="fv-plugins-message-container">
                                    <ErrorMessage
                                      name={`pageData`}
                                      component="div"
                                      className="fv-help-block"
                                    />
                                  </div>
                                </div>
                              </div>
                              <div className="row mb-3">
                                <label
                                  className="col-lg-4 col-form-label fw-bold fs-6"
                                  htmlFor={`customPageKeyWord`}
                                >
                                  Display
                                </label>
                                <div className="col-lg-8 fv-row">
                                  <div className="form-check form-check-custom form-check-solid  d-flex fw-semibold align-items-center justify-content-start">
                                    <Field
                                      name="onHeader"
                                      type="checkbox"
                                      className="form-check-input"
                                      id="onHeader"
                                    />
                                    <label
                                      className="form-check-label fs-6 m-0 ms-2 me-9"
                                      htmlFor="onHeader"
                                    >
                                      On Header Menu
                                    </label>

                                    <Field
                                      name="onFooter"
                                      type="checkbox"
                                      className="form-check-input"
                                      id="onFooter"
                                    />
                                    <label
                                      className="form-check-label fs-6 m-0 ms-2"
                                      htmlFor="onFooter"
                                    >
                                      On Footer Menu
                                    </label>
                                  </div>
                                </div>
                              </div>
                              <SeoFields
                                titleField="customPageTitle"
                                descField="customPageDescription"
                                keywordField="customPageKeyWord"
                                slugField="customPageSlug"
                              />
                              <div className="d-flex align-items-center justify-content-end mt-7">
                                <button
                                  type="button"
                                  className="btn btn-primary btn-sm"
                                  disabled={adding}
                                  onClick={submitForm}
                                >
                                  {adding ? SAVING : "Save"}
                                </button>
                              </div>
                            </fieldset>
                          </div>
                        )
                      );
                    }}
                  </Formik>
                )}
              </>
            </Modal.Body>
          </CanvasModal>

          {deleting ? (
            <Loader />
          ) : (
            customPage && (
              <CustomCard
                customPageList={customPage}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            )
          )}
        </div>
      </div>
    </>
  );
};

const mapStateToProps = (state: any) => {
  return {
    loadingCustomPage: state.getCustomPageReducer.loading,
    customPage: state.getCustomPageReducer.customPage,
    errCustomPage: state.getCustomPageReducer.error,
    locationList: state.getUserLocationReducer.userLocationList,
    customById: state.getCustomPageByIdReducer.customById,
    loading: state.getCustomPageByIdReducer.loading,
    adding: state.customPageReducer.addCustomLoading,
    deleting: state.customPageReducer.deleteCustomLoading,
    brandInfo: state.addBrandInfoReducer.res,
  };
};

const mapDispatchToProps = (dispatch: any) => {
  return {
    getCustomPage: () => dispatch(getCustomPagesAction()),
    getCustomPageById: (id: any) => dispatch(getCustomPageByIdAction(id)),
    addCustomPage: (data: any, callback: Function) =>
      dispatch(addCustomPageAction(data, callback)),
    deleteCustomPage: (id: any, callback: Function) =>
      dispatch(deleteCustomPageAction(id, callback)),
    getUserLocation: () => dispatch(getUserLocationAction()),
    getDetails: () => dispatch(getDetailsAction()),
    getBrandInfo: () => dispatch(getBrandInfoAction()),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(Custom);
