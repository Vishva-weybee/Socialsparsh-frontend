import {
  FormikHelpers,
  FormikState,
  FormikValues,
  useFormikContext,
} from "formik";
import { styles } from "../helper";

export const PreviewContactDetails = () => {
  const { values }: FormikState<FormikValues> & FormikHelpers<FormikValues> =
    useFormikContext();

  return (
    <>
      {values.showPersonalInfo && (
        <div className="card border border-2">
          <div className="p-5" id="pName">
            <div className="mb-3 pb-5 border-secondary border-bottom border-1">
              <div className="d-flex justify-content-center lh-1">
                <span
                  className="preview-firstname mx-1 capitalize head3 "
                  style={{ fontFamily: `${values?.fonts}` }}
                >
                  {values?.firstName}
                </span>
                <span
                  className="preview-lastname capitalize head3"
                  style={{ fontFamily: `${values?.fonts}` }}
                >
                  {values?.lastName}
                </span>
              </div>
              <div className="d-flex justify-content-center mt-2">
                {values?.designation && values?.designation !== "null" && (
                  <span className="preview-designation mx-1 capitalize fs-4">
                    {values?.designation}
                  </span>
                )}
              </div>
            </div>
            {values?.phoneNumber && (
              <>
                <div
                  className="d-flex align-items-center gap-5 cursor-pointer"
                  title="Mobile Number"
                >
                  <a
                    className="btn btn-icon btn-sm rounded-circle p-6"
                    style={styles(values.colorCode, "border")}
                  >
                    <i
                      className="fa-solid fa-phone"
                      style={styles(values.colorCode, "color")}
                    ></i>
                  </a>
                  <span
                    className="d-block text5"
                    style={{ fontFamily: `${values?.secondaryFont}` }}
                  >
                    {values?.phoneNumber}
                  </span>
                </div>
                <div className="separator separator-dashed border-secondary my-3"></div>
              </>
            )}
            {values?.email && (
              <>
                <div
                  className="d-flex align-items-center gap-5 cursor-pointer"
                  title="Email"
                >
                  <a
                    className="btn btn-icon btn-sm rounded-circle p-6"
                    style={styles(values.colorCode, "border")}
                  >
                    <i
                      className="fa-solid fa-envelope"
                      style={styles(values.colorCode, "color")}
                    ></i>
                  </a>
                  <div>
                    <span
                      className="d-block text5 text-break"
                      style={{ fontFamily: `${values?.secondaryFont}` }}
                    >
                      {values?.email}
                    </span>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
};
