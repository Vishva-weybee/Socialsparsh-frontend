import {
  FormikHelpers,
  FormikState,
  FormikValues,
  useFormikContext,
} from "formik";
import { styles } from "../helper";

const PreviewCompanyDetail = () => {
  const { values }: FormikState<FormikValues> & FormikHelpers<FormikValues> =
    useFormikContext();

  return (
    <>
      {values.showBusinessInfo && (
        <div className="card border border-2">
          <div className="p-5">
            <div className="mb-3 pb-5 border-secondary border-bottom text-center border-1">
              <div
                className="head3 fe-semibold mb-3"
                style={{ fontFamily: `${values?.fonts}` }}
              >
                {values?.companyName}
              </div>

              <div className="" id="pBusinessDescription">
                <span className="text-dark  d-block fs-4 text-break lh-4 ">
                  {values?.businessDescription}
                </span>
              </div>
            </div>

            {values?.companyPhoneNumber && (
              <>
                <a
                  href={`tel:${values?.companyPhoneNumber}`}
                  className="d-flex align-items-center gap-5 cursor-pointer text-dark"
                  id="pCompanyNumber"
                  title="Mobile Number"
                >
                  <a
                    className="btn btn-icon btn-sm rounded-circle p-6"
                    href={`tel:${values.companyPhoneNumber}`}
                    style={styles(values.colorCode, "border")}
                  >
                    <i
                      className="fa-solid fa-phone"
                      style={styles(values.colorCode, "color")}
                    />
                  </a>
                  <div>
                    <span
                      className="d-block text5 text-break"
                      style={{ fontFamily: `${values?.secondaryFont}` }}
                    >
                      {values?.companyPhoneNumber}
                    </span>
                  </div>
                </a>
                <div className="separator separator-dashed border-secondary my-3"></div>
              </>
            )}

            {values?.companyEmail && (
              <>
                <a
                  href={`mailto:${values?.companyEmail}`}
                  className="d-flex align-items-center gap-5 cursor-pointer text-dark"
                  id="pCompanyEmail"
                  title="Email"
                >
                  <a
                    className="btn btn-icon btn-sm rounded-circle p-6"
                    style={styles(values.colorCode, "border")}
                  >
                    <i
                      className="fa-solid fa-envelope"
                      style={styles(values.colorCode, "color")}
                    />
                  </a>
                  <div>
                    <span
                      className="d-block text5 text-break"
                      style={{ fontFamily: `${values?.secondaryFont}` }}
                    >
                      {values?.companyEmail}
                    </span>
                  </div>
                </a>
                <div className="separator separator-dashed border-secondary my-3"></div>
              </>
            )}

            {values?.website && (
              <>
                <a
                  href={values?.website}
                  className="d-flex align-items-center gap-5 cursor-pointer text-dark"
                  id="pWebsite"
                  title="Website"
                  target="_blank"
                >
                  <a
                    className="btn btn-icon  btn-sm rounded-circle p-6"
                    style={styles(values.colorCode, "border")}
                  >
                    <i
                      className="fa-solid fa-globe"
                      style={styles(values.colorCode, "color")}
                    />
                  </a>
                  <span
                    className="d-block text5 text-break"
                    style={{ fontFamily: `${values?.secondaryFont}` }}
                  >
                    {values?.website.replace(/^https?:\/\//, "")}
                  </span>
                </a>
                <div className="separator separator-dashed border-secondary my-3"></div>
              </>
            )}

            {values?.businessAddress && (
              <a
                href={`http://maps.google.com/?q=${encodeURIComponent(
                  `${values?.companyName},${values?.businessAddress}`
                )}`}
                className="d-flex align-items-center gap-5 cursor-pointer text-dark"
                id="pBusinessAddress"
                title="Address"
                target="_blank"
              >
                <a
                  className="btn btn-icon btn-sm rounded-circle p-6"
                  style={styles(values.colorCode, "border")}
                >
                  <i
                    className="fa-solid fa-location-dot"
                    style={styles(values.colorCode, "color")}
                  />
                </a>
                <span
                  className="d-block text5 text-break"
                  style={{ fontFamily: `${values?.secondaryFont}` }}
                >
                  {values?.businessAddress}
                </span>
              </a>
            )}
          </div>
        </div>
      )}
    </>
  );
};
export default PreviewCompanyDetail;
