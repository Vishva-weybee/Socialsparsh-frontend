import * as Yup from "yup";
import { Form, Field, Formik, ErrorMessage } from "formik";
import {
  convert,
  getFormData,
  validateInputBox,
} from "../../../../helpers/helperFunction";
import { SOCIAL_SUB_CATEGORY_LIST } from "../../../../helpers/RoutesConstant";
import { adminRelativePath } from "../../../../helpers/relativePath";
import { useNavigate } from "react-router-dom";
import { FC, useEffect, useRef } from "react";
import { InputImage } from "../../../commomComponent/common/InputImage/InputImage";
import {
  CANCEL,
  PLEASE_WAIT,
  SUBMIT,
} from "../../../../helpers/GlobalConstants";
import Select from "react-select";
import { connect } from "react-redux";
import { getCountryCodesAction } from "@src/app/reducers/countryCodeReducer/countryCodeAction";

interface initialObject {
  name: string;
  categoryId: any;
  SubCategoryImage?: any;
  eventDate: any;
  endDate: any;
  IsActive?: boolean;
  Captions?: string;
  IsDisplayOnHome: boolean;
  preReminder: boolean;
  countries: [];
}

const initialValue: initialObject = {
  name: "",
  categoryId: NaN,
  SubCategoryImage: undefined,
  eventDate: "",
  endDate: "",
  IsActive: true,
  Captions: "Being happy never goes out of style.",
  IsDisplayOnHome: true,
  preReminder: false,
  countries: [],
};

interface editDataObject {
  name: string;
  categoryId: any;
  SubCategoryImage?: any;
  eventDate?: any;
  endDate?: any;
  isActive: boolean;
  isDisplayOnHome: boolean;
  preReminder: boolean;
  countries: [];
}

function editData(editData: editDataObject): initialObject {
  return {
    name: editData.name,
    categoryId: editData.categoryId,
    SubCategoryImage: null,
    eventDate: editData.eventDate ? convert(editData.eventDate) : null,
    endDate: editData.endDate ? convert(editData.endDate) : null,
    IsActive: editData.isActive,
    Captions: "Being happy never goes out of style.",
    IsDisplayOnHome: editData.isDisplayOnHome,
    preReminder: editData.preReminder,
    countries: editData.countries,
  };
}

type props = {
  params: any;
  FORM_DATA: any;
  subCategoryData: any;
  addSubCategoryDispatch: Function;
  updateSubCategoryData: Function;
  activeCategoryList: any;
  submitRes: string;
  countries: any;
  loadingCountryCode: boolean;
  getCountryCodes: Function;
};

interface formObject {
  [key: string]: any;
}

const AddSubCategoryForm: FC<props> = ({
  params,
  subCategoryData,
  addSubCategoryDispatch,
  updateSubCategoryData,
  activeCategoryList,
  loadingCountryCode,
  countries,
  getCountryCodes,
}) => {
  const fileRef = useRef<formObject>();
  const navigate = useNavigate();

  const validate = Yup.object().shape({
    name: Yup.string().required("Name is Required"),
    categoryId: Yup.number()
      .required("Sub Category is Required")
      .typeError("Sub Category is Required"),
    SubCategoryImage: (Yup as any)
      .mixed()
      .nullable()
      .test("required", "Sub Category Image is Required", (value: any) => {
        let req: any;
        if (params.id) {
          req = true;
        }
        if (value) {
          req = true;
        }
        return req;
      }),
  });

  useEffect(() => {
    getCountryCodes();
  }, []);

  const options = countries?.data?.map((data: any) => {
    return {
      label: (
        <div>
          <img
            src={data.flag}
            width={"25px"}
            height={"25px"}
            className="me-2"
          />
          <span>{data.name}</span>
        </div>
      ),
      value: data.id,
    };
  });

  const defaultValue = countries?.data
    ?.filter((country: any) => {
      return subCategoryData?.countries?.includes(country.id);
    })
    .map((data: any) => {
      return {
        label: (
          <div>
            <img
              src={data.flag}
              width={"25px"}
              height={"25px"}
              className="me-2"
            />
            <span>{data.name}</span>
          </div>
        ),
        value: data.id,
      };
    });

  return (
    <Formik
      enableReinitialize
      initialValues={params.id ? editData(subCategoryData) : initialValue}
      validationSchema={validate}
      onSubmit={async (values) => {
        const newFormData = getFormData({
          ...values,
          eventDate: values.eventDate || "",
          endDate: values.endDate || "",
        });
        if (params.id) {
          await updateSubCategoryData(newFormData, params.id, navigate);
        }
        if (!params.id) {
          await addSubCategoryDispatch(newFormData, navigate);
        }
      }}
    >
      {({ touched, errors, isSubmitting, setFieldValue, values }) => {
        return (
          <>
            <Form className="form">
              <div className="card-body border-top p-9">
                <div className="row mb-6">
                  <label className="col-lg-4 col-form-label fw-bold fs-6 required">
                    Name
                  </label>

                  <div className="col-lg-8 fv-row">
                    <Field
                      type="text"
                      id="name"
                      className={`form-control form-control-lg form-control-solid input-focus-border-line ${
                        touched["name"] &&
                        errors["name"] &&
                        "is-invalid inValidBorder"
                      }`}
                      placeholder="Name"
                      name="name"
                    />

                    <ErrorMessage
                      name="name"
                      component="div"
                      className="errorMsg"
                    />
                  </div>
                </div>

                <div className="row mb-6">
                  <label className="col-lg-4 col-form-label fw-bold fs-6 required">
                    Category
                  </label>

                  <div className="col-lg-8 fv-row">
                    <Field
                      as="select"
                      name="categoryId"
                      id="categoryId"
                      className={`form-select form-select-solid form-control-lg  input-focus-border-line ${
                        touched["categoryId"] &&
                        errors["categoryId"] &&
                        "is-invalid inValidBorder"
                      }`}
                    >
                      <option value={NaN} disabled>
                        Select Category
                      </option>
                      {activeCategoryList.map(
                        (categoryInfo: any, index: number) => (
                          <option key={index} value={categoryInfo.id}>
                            {categoryInfo.name}
                          </option>
                        )
                      )}
                    </Field>

                    <ErrorMessage
                      name="categoryId"
                      component="div"
                      className="errorMsg"
                    />
                  </div>
                </div>

                <div className="row mb-6">
                  <label className="col-lg-4 col-form-label fw-bold fs-6 required">
                    Image
                  </label>

                  <div className="col-lg-8 fv-row">
                    <InputImage
                      name="SubCategoryImage"
                      validate={validateInputBox}
                      setFieldValue={setFieldValue}
                      refrence={fileRef}
                      disabled={false}
                      defaultValue={subCategoryData?.subCategoryImage}
                    />

                    <ErrorMessage
                      name="SubCategoryImage"
                      component="div"
                      className="errorMsg"
                    />
                  </div>
                </div>

                <div className="row mb-6">
                  <label className="col-lg-4 col-form-label fw-bold fs-6">
                    Event Date
                  </label>

                  <div className="col-lg-8 fv-row">
                    <Field
                      type="date"
                      id="eventDate"
                      className={`form-control form-control-lg form-control-solid input-focus-border-line ${
                        touched["eventDate"] &&
                        errors["eventDate"] &&
                        "is-invalid inValidBorder"
                      }`}
                      placeholder=""
                      name="eventDate"
                    />

                    <ErrorMessage
                      name="eventDate"
                      component="div"
                      className="errorMsg"
                    />
                  </div>
                </div>
                <div className="row mb-6">
                  <label className="col-lg-4 col-form-label fw-bold fs-6">
                    End Date
                  </label>

                  <div className="col-lg-8 fv-row">
                    <Field
                      type="date"
                      id="endDate"
                      className={`form-control form-control-lg form-control-solid input-focus-border-line ${
                        touched["endDate"] &&
                        errors["endDate"] &&
                        "is-invalid inValidBorder"
                      }`}
                      placeholder=""
                      name="endDate"
                    />

                    <ErrorMessage
                      name="endDate"
                      component="div"
                      className="errorMsg"
                    />
                  </div>
                </div>
                <div className="row mb-6">
                  <label className="col-lg-4"></label>
                  <div className="col-lg-8 fv-row">
                    <div className="d-flex gap-4">
                      <div className="col-lg-4">
                        <div className="form-check form-check-custom form-check-solid">
                          <Field
                            type="checkbox"
                            className="form-check-input"
                            name="IsDisplayOnHome"
                            id="isDisplayOnHome"
                          />
                          <label
                            className="form-check-label fw-bold"
                            htmlFor="isDisplayOnHome"
                          >
                            Display On Home
                          </label>
                        </div>
                      </div>
                      <div className="col-lg-4">
                        <div className="form-check form-check-custom form-check-solid">
                          <Field
                            type="checkbox"
                            className="form-check-input"
                            name="preReminder"
                            id="preReminder"
                          />
                          <label
                            className="form-check-label fw-bold"
                            htmlFor="preReminder"
                          >
                            Pre-Reminder
                          </label>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="row mb-6">
                  <label className="col-lg-4 col-form-label fw-bold fs-6">
                    Select Country
                  </label>

                  <div className="col-lg-8 fv-row">
                    <Select
                      isSearchable={false}
                      isLoading={loadingCountryCode}
                      defaultValue={defaultValue}
                      isMulti
                      options={options}
                      placeholder="Select Country"
                      onChange={(selected: any) =>
                        setFieldValue(
                          `countries`,
                          selected.map((x: any) => {
                            return x.value;
                          })
                        )
                      }
                      name={`countries`}
                    ></Select>
                  </div>
                </div>
              </div>

              <div className="d-flex justify-content-end gap-3 py-6 px-6">
                <button
                  type="reset"
                  className="btn btn-light btn-active-light-primary"
                  onClick={() =>
                    navigate(adminRelativePath(`${SOCIAL_SUB_CATEGORY_LIST}`))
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
          </>
        );
      }}
    </Formik>
  );
};

const mapStateToProps = (state: any) => {
  return {
    loadingCountryCode: state.countryCodeReducer.loading,
    countries: state.countryCodeReducer.countryCode,
  };
};

const mapDispatchToProps = (dispatch: any) => {
  return {
    getCountryCodes: () => dispatch(getCountryCodesAction()),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(AddSubCategoryForm);
