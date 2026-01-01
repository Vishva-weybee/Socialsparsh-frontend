import { FC, useRef } from "react";
import * as Yup from "yup";
import { ErrorMessage, Field, Form, Formik } from "formik";
import { useNavigate } from "react-router";
import {
  adminRelativePath,
  socialRelativePath,
} from "../../../../helpers/relativePath";
import {
  SOCIAL_CATEGORY_LIST,
  SOCIAL_HOME_NEW,
} from "../../../../helpers/RoutesConstant";
import {
  convert,
  getFormData,
  validateInputBox,
} from "../../../../helpers/helperFunction";
import "react-toastify/dist/ReactToastify.css";
import { InputImage } from "../../../commomComponent/common/InputImage/InputImage";
import {
  CANCEL,
  PLEASE_WAIT,
  SUBMIT,
} from "../../../../helpers/GlobalConstants";

interface initialObject {
  name: string;
  CategoryImage?: any;
  description: any;
  IsActive?: boolean;
  Captions?: string;
  IsGlobal?: "true" | "false";
}

const initialValue: initialObject = {
  name: "",
  CategoryImage: undefined,
  description: "",
  IsActive: true,
  Captions: "Being happy never goes out of style.",
  IsGlobal: "false",
};

interface editDataObject {
  name: string;
  CategoryImage?: any;
  description: any;
  isActive: boolean;
  isGloble?: "true" | "false";
}

function editData(editData: editDataObject): initialObject {
  return {
    name: editData.name,
    CategoryImage: null,
    description: editData.description,
    IsActive: editData.isActive,
    Captions: "Being happy never goes out of style.",
    IsGlobal: editData.isGloble ? "true" : "false",
  };
}

type props = {
  FORM_DATA: any;
  categoryData: any;
  params: any;
  addCategoryDispatch: Function;
  updateCategoryData: Function;
  submitRes: string;
};

interface formObject {
  [key: string]: any;
}

const AddCategoryForm: FC<props> = ({
  FORM_DATA,
  categoryData,
  params,
  addCategoryDispatch,
  updateCategoryData,
}) => {
  const fileRef = useRef<formObject>();
  const navigate = useNavigate();

  function dynamicValidater(): any {
    const validateObj = {};
    FORM_DATA.map((item: any) => {
      if (item.type == "text") {
        Object.assign(validateObj, {
          [item.name]: Yup.string().required(item.name + " is Required"),
        });
      }
    });
    return validateObj;
  }

  const validate = Yup.object().shape({
    ...dynamicValidater(),
    name: Yup.string().required("Name is Required"),
    description: Yup.string().required("Description is Required"),
    CategoryImage: (Yup as any)
      .mixed()
      .nullable()
      .test("required", "Category Image is Required", (value: any) => {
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

  return (
    <>
      <Formik
        enableReinitialize
        initialValues={params.id ? editData(categoryData) : initialValue}
        validationSchema={validate}
        onSubmit={async (values) => {
          const newData = { ...values, IsGloble: values.IsGlobal === "true" };
          const newFormData = getFormData(newData);

          if (params.id) {
            await updateCategoryData(newFormData, params.id, navigate);
          }
          if (!params.id) {
            await addCategoryDispatch(newFormData, navigate);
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
                        disabled={isSubmitting ? true : false}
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
                      Category Image
                    </label>

                    <div className="col-lg-8 fv-row">
                      <InputImage
                        name="CategoryImage"
                        validate={validateInputBox}
                        setFieldValue={setFieldValue}
                        refrence={fileRef}
                        disabled={isSubmitting ? true : false}
                        defaultValue={categoryData?.categoryImageUrl}
                      />

                      <ErrorMessage
                        name="CategoryImage"
                        component="div"
                        className="errorMsg"
                      />
                    </div>
                  </div>

                  <div className="row mb-6">
                    <label className="col-lg-4 col-form-label fw-bold fs-6 required">
                      Description
                    </label>

                    <div className="col-lg-8 fv-row">
                      <Field
                        type="textarea"
                        id="description"
                        className={`form-control form-control-lg form-control-solid input-focus-border-line ${
                          touched["description"] &&
                          errors["description"] &&
                          "is-invalid inValidBorder"
                        }`}
                        placeholder="Description"
                        name="description"
                        disabled={isSubmitting ? true : false}
                      />

                      <ErrorMessage
                        name="description"
                        component="div"
                        className="errorMsg"
                      />
                    </div>
                  </div>

                  <div className="row mb-6">
                    <label
                      className="col-lg-4 col-form-label fw-bold fs-6 required"
                      id="my-radio-group"
                    >
                      Is Global
                    </label>
                    <div className="col-lg-8 fv-row">
                      <div
                        className="d-flex gap-4"
                        role="group"
                        aria-labelledby="my-radio-group"
                      >
                        <div className="col-lg-4">
                          <div className="form-check form-check-custom form-check-solid">
                            <Field
                              type="radio"
                              className="form-check-input cursor-pointer"
                              name="IsGlobal"
                              id="yes"
                              value="true"
                            />
                            <label
                              className="form-check-label fw-bold cursor-pointer"
                              htmlFor="yes"
                            >
                              Yes
                            </label>
                          </div>
                        </div>
                        <div className="col-lg-4">
                          <div className="form-check form-check-custom form-check-solid">
                            <Field
                              type="radio"
                              className="form-check-input cursor-pointer"
                              name="IsGlobal"
                              id="no"
                              value="false"
                            />
                            <label
                              className="form-check-label fw-bold cursor-pointer"
                              htmlFor="no"
                            >
                              No
                            </label>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="d-flex justify-content-end gap-3 py-6 px-6">
                  <button
                    type="reset"
                    className="btn btn-light btn-active-light-primary"
                    onClick={() =>
                      navigate(adminRelativePath(`${SOCIAL_CATEGORY_LIST}`))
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
    </>
  );
};
export default AddCategoryForm;
