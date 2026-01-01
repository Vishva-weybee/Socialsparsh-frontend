import {
  FormikHelpers,
  FormikState,
  FormikValues,
  useFormikContext,
} from "formik";

export const PreviewHeader = () => {
  const { values }: FormikState<FormikValues> & FormikHelpers<FormikValues> =
    useFormikContext();

  return (
    <div className="pb-5">
      {(values?.logoImage || values?.logoURL) && (
        <div className="px-8 d-flex justify-content-center" id="image">
          <img
            src={
              values?.logoImage
                ? typeof values?.logoImage !== "string"
                  ? URL.createObjectURL(values?.logoImage)
                  : values.logoImage
                : values?.logoURL && values?.logoURL
            }
            className={`preview-company-logo image-fluid ${
              values?.theme == "1"
                ? "rounded-circle"
                : values?.theme == "2"
                ? "rounded"
                : ""
            }`}
            style={{
              borderColor: `${values?.theme == "3" ? "" : values?.colorCode}`,
              height: `${values?.theme == "1" ? `${values.logoSize}rem` : ""}`,
              width: `${values.logoSize}rem`,
            }}
          />
        </div>
      )}
    </div>
  );
};
