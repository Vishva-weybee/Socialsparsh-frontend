import { KTSVG } from "@src/_metronic/helpers";
import { Field, Formik } from "formik";
import * as Yup from "yup";
interface props {
  validationSchema?: Object;
  fieldName?: string;
  fieldValue: any;
  initialValues?: Object;
  onSubmit?: Function;
  placeholder?: string;
  noValidate?: boolean;
  setFieldValue: any;
}

const AddKeyword = ({
  validationSchema,
  fieldName,
  fieldValue,
  initialValues,
  onSubmit,
  placeholder,
  noValidate,
  setFieldValue,
}: props) => {
  const defaultValues = { keyword: "" };
  const defaultValidation = Yup.object().shape({
    keyword: Yup.string().required("Required"),
  });

  return (
    <Formik
      enableReinitialize
      initialValues={initialValues ? initialValues : defaultValues}
      validateOnBlur={false}
      validateOnChange={true}
      validationSchema={
        validationSchema
          ? validationSchema
          : noValidate
          ? Yup.object().shape({})
          : defaultValidation
      }
      onSubmit={onSubmit ? onSubmit() : () => {}}
    >
      {({
        errors,
        touched,
        resetForm,
        setTouched,
        values,
        setErrors,
        setFieldError,
      }: any) => (
        <div className=" d-flex justify-content-start align-items-center gap-4">
          <div className="">
            <Field
              type="text"
              name={fieldName ? Object.keys(values)[0] : "keyword"}
              placeholder={placeholder ? placeholder : "Keyword"}
              className={`form-control form-control-sm mb-lg-0 w-100  ${
                fieldName
                  ? touched[Object.keys(touched)[0]] &&
                    errors[Object.keys(values)[0]]
                    ? " inValidBorder"
                    : "border-0"
                  : touched.keyword && errors.keyword
                  ? " inValidBorder"
                  : "border-0"
              }`}
              onKeyDown={(e: any) => {
                if (e.code == "Enter") {
                  e.preventDefault();
                  if (e.target.value != "") {
                    setFieldValue(
                      fieldName,
                      !fieldValue
                        ? [values[Object.keys(values)[0]]]
                        : [...fieldValue, values[Object.keys(values)[0]]]
                    ).then(() => resetForm());
                  } else {
                    setTouched({ [Object.keys(values)[0]]: true });
                    setFieldError(`${[Object.keys(values)[0]]}`, "required");
                  }
                }
              }}
            />
          </div>
          <div className="d-flex gap-2">
            <button
              className="btn btn-icon btn-icon-muted  btn-white btn-active-white p-1 w-30px h-30px rounded-circle"
              type="button"
              title="Add"
              style={{ color: "#ae02d4" }}
              onClick={() => {
                if (values[Object.keys(values)[0]]) {
                  onSubmit
                    ? onSubmit()
                    : setFieldValue(
                        fieldName,
                        !fieldValue
                          ? [values[Object.keys(values)[0]]]
                          : [...fieldValue, values[Object.keys(values)[0]]]
                      ).then(() => resetForm());
                } else {
                  setTouched({ [Object.keys(values)[0]]: true });
                  setFieldError(`${[Object.keys(values)[0]]}`, "required");
                }
              }}
            >
              <KTSVG
                path="/media/icons/duotune/arrows/arr075.svg"
                className="svg-icon-3"
              />
            </button>
          </div>
        </div>
      )}
    </Formik>
  );
};

export default AddKeyword;
