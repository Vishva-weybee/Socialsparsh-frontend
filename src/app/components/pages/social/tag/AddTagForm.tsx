import * as Yup from "yup";
import { Form, Field, Formik, ErrorMessage } from "formik";
import { useNavigate } from "react-router-dom";
import { FC, useRef } from "react";
import {
  adminRelativePath,
  socialRelativePath,
} from "../../../../helpers/relativePath";
import {
  SOCIAL_HOME_NEW,
  SOCIAL_TAG_LIST_NEW,
} from "../../../../helpers/RoutesConstant";
import {
  getFormData,
  validateInputBox,
} from "../../../../helpers/helperFunction";
import { InputImage } from "../../../commomComponent/common/InputImage/InputImage";
import {
  CANCEL,
  PLEASE_WAIT,
  SUBMIT,
} from "../../../../helpers/GlobalConstants";

interface initialObject {
  name: string;
  TagImage?: any;
  IsActive?: boolean;
}

const initialValue: initialObject = {
  name: "",
  TagImage: undefined,
  IsActive: true,
};

interface editDataObject {
  name: string;
  TagImage?: any;
  isActive: boolean;
}

function editData(editData: editDataObject): initialObject {
  return {
    name: editData.name,
    TagImage: null,
    IsActive: editData.isActive,
  };
}

type props = {
  params: any;
  FORM_DATA: any;
  tagData: any;
  addTagDispatch: Function;
  updateTagData: Function;
  submitRes: string;
};

interface formObject {
  [key: string]: any;
}

const AddTagForm: FC<props> = ({
  params,
  FORM_DATA,
  tagData,
  addTagDispatch,
  updateTagData,
  submitRes,
}) => {
  const fileRef = useRef<formObject>();
  const navigate = useNavigate();

  function dynamicValidater(): any {
    const validateObj = {};
    FORM_DATA.map((item: any) => {
      if (item.type === "text") {
        Object.assign(validateObj, {
          name: Yup.string().required(item.label + " is Required"),
        });
      }
      if (item.type === "file") {
        Object.assign(validateObj, {
          [item.name]: (Yup as any)
            .mixed()
            .nullable()
            .test("required", "Tag Image is Required", (value: any) => {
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
      }
      // if (item.type == "file") {
      //   Object.assign(validateObj, {
      //     TagImage: Yup.mixed()
      //       .nullable()
      //       .test(
      //         "type",
      //         "Invalid file format selection, only jpg, jpeg, png file allowed",
      //         (value) => {
      //           return (
      //             (value && SUPPORTED_FORMATS.includes(value?.type)) ||
      //             (params.id && true)
      //           );
      //         }
      //       ),
      //   });
      // }
    });
    return validateObj;
  }

  const validate = Yup.object().shape({
    ...dynamicValidater(),
  });

  return (
    <>
      <Formik
        enableReinitialize
        initialValues={params.id ? editData(tagData) : initialValue}
        validationSchema={validate}
        onSubmit={async (values) => {
          const newFormData: any = getFormData(values);

          if (params.id) {
            await updateTagData(newFormData, params.id, navigate);
          }
          if (!params.id) {
            await addTagDispatch(newFormData, navigate);
          }
        }}
      >
        {({ values, touched, errors, isSubmitting, setFieldValue }) => (
          <Form className="form">
            <div className="card-body border-top p-9">
              <div className="row mb-6">
                <label className="col-lg-4 col-form-label fw-bold fs-6 required">
                  Tag Name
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
                    // className={`form-control form-control-lg form-control-solid mb-3 mb-lg-0 w-100 input-focus-border-line, ${touched["name"] && errors["name"] && "is-invalid inValidBorder"
                    //   }`}
                    placeholder="Tag Name"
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
                  Tag Image
                </label>

                <div className="col-lg-8 fv-row">
                  {/* <div className="d-flex align-items-center"> */}
                  <InputImage
                    name="TagImage"
                    validate={validateInputBox}
                    setFieldValue={setFieldValue}
                    refrence={fileRef}
                    disabled={isSubmitting ? true : false}
                    defaultValue={tagData?.tagImageUrl}
                  />
                  {/* </div> */}
                  <ErrorMessage
                    name="TagImage"
                    component="div"
                    className="errorMsg"
                  />
                </div>
              </div>
            </div>

            <div className="d-flex justify-content-end gap-3 py-6 px-6">
              <button
                type="reset"
                className="btn btn-light btn-active-light-primary"
                onClick={() =>
                  navigate(adminRelativePath(`${SOCIAL_TAG_LIST_NEW}`))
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
                    {/* Please wait... <span className="spinner-border spinner-border-sm align-middle ms-2"></span> */}
                  </span>
                )}
              </button>
            </div>
          </Form>
        )}
      </Formik>
      {/* {submitRes && <ErrorMessageCom err={submitRes}/>} */}
    </>
  );
};

export default AddTagForm;
