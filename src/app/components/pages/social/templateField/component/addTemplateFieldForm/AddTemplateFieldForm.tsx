import { FC, useRef } from "react";
import { Field, Form, Formik } from "formik";
import {
  getFormData,
  SUPPORTED_FORMATS,
  validateInputBox,
} from "../../../../../../helpers/helperFunction";
import {
  addTemplateField,
  updateTemplateField,
} from "../../../../../../reducers/socialReducers/templateField/templateFieldAction";
import { connect } from "react-redux";
import { useNavigate } from "react-router-dom";
import * as Yup from "yup";
import {
  adminRelativePath,
  socialRelativePath,
} from "../../../../../../helpers/relativePath";
import {
  SOCIAL_HOME_NEW,
  SOCIAL_TEMPLATE_FIELD_LIST_NEW,
} from "../../../../../../helpers/RoutesConstant";
import { InputImage } from "../../../../../commomComponent/common/InputImage/InputImage";
import {
  CANCEL,
  PLEASE_WAIT,
  SUBMIT,
} from "../../../../../../helpers/GlobalConstants";

type props = {
  templateFieldData: any;
  updateTemplateFieldDispatch: Function;
  addTemplateFieldDispatch: Function;
  typeListData: any;
  state: any;
  newTemplateDetail: any;
  updateTemplateFieldRes: string;
  addTemplateFieldRes: string;
};

interface initialObject {
  Name: string;
  TemplateFieldTypeid: string;
  Value?: string;
  FieldImage?: any;
  IsActive: boolean;
  IsRequired: boolean;
}

const initialValue: initialObject = {
  Name: "",
  TemplateFieldTypeid: "",
  Value: "",
  FieldImage: "",
  IsActive: true,
  IsRequired: false,
};

interface editDataObject {
  name: string;
  templateFieldTypeId: 1;
  value: "";
  FieldImage: any;
  isActive: boolean;
  isRequired: boolean;
}

interface formObject {
  [key: string]: any;
}

function editData(editData: editDataObject): initialObject {
  return {
    Name: editData.name,
    TemplateFieldTypeid: String(editData.templateFieldTypeId),
    Value: editData.value,
    FieldImage: null,
    IsActive: editData.isActive,
    IsRequired: editData.isRequired,
  };
}

const AddTemplateFieldForm: FC<props> = ({
  newTemplateDetail,
  templateFieldData,
  state,
  typeListData,
  updateTemplateFieldDispatch,
  addTemplateFieldDispatch,
  updateTemplateFieldRes,
  addTemplateFieldRes,
}) => {
  const fileRef = useRef<formObject>();
  const navigate = useNavigate();

  const validateFun = Yup.object().shape({
    Name: Yup.string().required("Required"),
    TemplateFieldTypeid: Yup.number().required("Required"),
    // Value: Yup.string().when("TemplateFieldTypeid", {
    //   is: (TemplateFieldTypeid: any) => TemplateFieldTypeid === 1,
    //   then: Yup.string().required("Required"),
    //   otherwise: Yup.string().optional(),
    // }),
    // FieldImage: Yup.mixed().when("TemplateFieldTypeid", {
    //   is: (TemplateFieldTypeid: any) => TemplateFieldTypeid === 2,
    //   then: Yup.mixed()
    //     .nullable()
    //     .test(
    //       "type",
    //       "Invalid file format selection, only jpg, jpeg, png file allowed",
    //       (value) => {
    //         return !value || (value && SUPPORTED_FORMATS.includes(value?.type));
    //       }
    //     ),
    //   otherwise: Yup.mixed().optional(),
    // }),
  });

  return (
    <>
      <Formik
        enableReinitialize
        initialValues={state.id ? editData(templateFieldData) : initialValue}
        validationSchema={validateFun}
        onSubmit={async (values) => {
          delete values[
            `${values.TemplateFieldTypeid === "1" ? "FieldImage" : "Value"}`
          ];
          if (state.id) {
            await updateTemplateFieldDispatch(values, state.id, navigate);
          }
          if (!state.id) {
            await addTemplateFieldDispatch(getFormData(values), navigate);
          }
        }}
      >
        {({
          errors,
          touched,
          isSubmitting,
          values,
          setFieldValue,
          resetForm,
        }) => {
          return (
            <Form className="form">
              <div className="card-body border-top p-9">
                <div className="row mb-6">
                  <label className="col-lg-4 col-form-label fw-bold fs-6 required">
                    Field Name
                  </label>

                  <div className="col-lg-8 fv-row">
                    <Field
                      type="text"
                      id="Name"
                      className={`form-control form-control-lg form-control-solid input-focus-border-line ${
                        touched.Name &&
                        errors.Name &&
                        "is-invalid inValidBorder"
                      }`}
                      placeholder="Add Field Name"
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

                <div className="row mb-6">
                  <label className="col-lg-4 col-form-label fw-bold fs-6 required">
                    Field Type
                  </label>

                  <div className="col-lg-8 fv-row">
                    <Field
                      as="select"
                      id="TemplateFieldTypeid"
                      className={`form-select form-select-solid form-control-lg input-focus-border-line ${
                        touched.TemplateFieldTypeid &&
                        errors.TemplateFieldTypeid &&
                        "is-invalid inValidBorder"
                      }`}
                      name="TemplateFieldTypeid"
                      disabled={state.id}
                    >
                      <option>Choose Field Type</option>
                      {typeListData.map((item: any) => (
                        <option value={item.id} key={item.id}>
                          {item.name}
                        </option>
                      ))}
                    </Field>
                    {touched.TemplateFieldTypeid &&
                      errors.TemplateFieldTypeid && (
                        <div className="fv-plugins-message-container">
                          <div className="fv-help-block">
                            <span role="alert">
                              {errors.TemplateFieldTypeid}
                            </span>
                          </div>
                        </div>
                      )}
                  </div>
                </div>

                <div className="row mt-6">
                  <label className="col-lg-4"></label>
                  <div className="col-lg-8 fv-row">
                    <div className="d-flex gap-4">
                      <div className="col-lg-4">
                        <label className="form-check form-check-custom form-check-solid me-9">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            value=""
                            name="IsRequired"
                            checked={values.IsRequired}
                            onChange={(e) =>
                              setFieldValue("IsRequired", e.target.checked)
                            }
                          />
                          <span className="form-check-label">Is Required</span>
                        </label>
                      </div>
                      <div className="col-lg-4">
                        <label className="form-check form-check-custom form-check-solid me-9">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            value=""
                            name="IsActive"
                            checked={values.IsActive}
                            onChange={(e) =>
                              setFieldValue("IsActive", e.target.checked)
                            }
                          />
                          <span className="form-check-label">Is Active</span>
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="d-flex justify-content-end gap-3 py-6 px-6">
                <button
                  className="btn btn-light  btn-active-light-primary"
                  onClick={() =>
                    navigate(
                      adminRelativePath(`${SOCIAL_TEMPLATE_FIELD_LIST_NEW}`)
                    )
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
    newTemplateDetail: state.templateFieldReducer.templateFieldData,
    addTemplateFieldRes: state.templateFieldReducer.error,
    updateTemplateFieldRes: state.updateTemplateFieldReducer.error,
  };
};

const mapDispatchToProps = (dispatch: any) => {
  return {
    addTemplateFieldDispatch: (formData: object, callback: Function) =>
      dispatch(addTemplateField(formData, callback)),
    updateTemplateFieldDispatch: (
      formData: object,
      id: number,
      callback: Function
    ) => dispatch(updateTemplateField(formData, id, callback)),
  };
};

export default connect(
  mapStateToProps,
  mapDispatchToProps
)(AddTemplateFieldForm);
