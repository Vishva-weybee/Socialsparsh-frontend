import { useRef, useState } from "react";
import {
  ErrorMessage,
  Field,
  FormikHelpers,
  FormikState,
  FormikValues,
  useFormikContext,
} from "formik";
import { useAppSelector } from "@src/app/hooks/hook";

import { KTSVG } from "@src/_metronic/helpers";
import { scrollToIframeElem } from "../cardVariables";

interface formObject {
  [key: string]: any;
}

const BusinessInformation = () => {
  const fileRef = useRef<formObject>();
  const {
    errors,
    touched,
    setFieldValue,
    values,
  }: FormikState<FormikValues> & FormikHelpers<FormikValues> =
    useFormikContext();

  const userLogoImage = useAppSelector(
    (state) => state.addBrandInfoReducer?.res?.data?.companyLogo
  );

  const [showEmail, setShowEmail] = useState(
    values.companyEmail2 ? true : false
  );
  const [showMobile, setShowMobile] = useState(
    values.companyPhoneNumber2 ? true : false
  );

  return (
    <>
      {/* Business Information */}

      {/* Company Name  && Website*/}
      <div className="row">
        <div className="col-md-6 fv-row mb-5">
          <label className="required fs-6 fw-bold mb-2" htmlFor="companyName">
            Company Name
          </label>
          <Field
            type="text"
            className={`form-control form-control-lg form-control-solid input-focus-border-line ${
              touched["companyName"] &&
              errors["companyName"] &&
              "is-invalid inValidBorder"
            }`}
            placeholder="Company Name"
            name="companyName"
            id="companyName"
            onFocus={() =>
              scrollToIframeElem(values.companyName ? "companyName" : "3")
            }
            onChange={(e : any)=>{
              setFieldValue("companyName", e.target.value.trim())
              setFieldValue("showBusinessInfo", values.companyName.trim().length > 0)
            }}
          />
          <div className="fv-plugins-message-container">
            <ErrorMessage
              name="companyName"
              component="div"
              className="fv-help-block"
            />
          </div>
        </div>
        <div className="col-md-6 fv-row mb-5">
          <label className="fs-6 fw-bold mb-2" htmlFor="website">
            Website
          </label>
          <Field
            type="text"
            className={`form-control form-control-lg form-control-solid input-focus-border-line`}
            placeholder="Website"
            name="website"
            id="website"
            onFocus={() => scrollToIframeElem(values.website ? "website" : "3")}
            onBlur={() => setFieldValue("website", values.website.trim())}
          />
        </div>
      </div>

      {/* Business Description */}
      <div className="row">
        <div className="col-12 fv-row mb-5">
          <label className="fs-6 fw-bold mb-2" htmlFor="businessDescription">
            Business Description
          </label>
          <Field
            as="textarea"
            type="text"
            className={`form-control form-control-lg form-control-solid input-focus-border-line`}
            placeholder="Business Description"
            name="businessDescription"
            id="businessDescription"
            onFocus={() =>
              scrollToIframeElem(
                values.businessDescription ? "businessDescription" : "3"
              )
            }
            onBlur={() =>
              setFieldValue(
                "businessDescription",
                values.businessDescription.trim()
              )
            }
          />
        </div>
      </div>

      {/* Company PhoneNumber */}
      <div className="row">
        <div className="col-md-6 fv-row mb-5">
          <label className="fs-6 fw-bold mb-2" htmlFor="companyPhoneNumber">
            Company Mobile Number
          </label>
          <div className="d-flex gap-3 align-items-center">
            <Field
              type="text"
              className={`form-control form-control-lg form-control-solid input-focus-border-line ${
                touched["companyPhoneNumber"] &&
                errors["companyPhoneNumber"] &&
                "is-invalid inValidBorder"
              }`}
              placeholder="Company Mobile Number"
              name="companyPhoneNumber"
              id="companyPhoneNumber"
              onFocus={() =>
                scrollToIframeElem(
                  values.companyPhoneNumber ? "companyPhoneNumber" : "3"
                )
              }
              onBlur={() =>
                setFieldValue(
                  "companyPhoneNumber",
                  values.companyPhoneNumber.trim()
                )
              }
            />
            {!showMobile && (
              <div>
                <button
                  type="button"
                  className={`btn btn-icon btn-sm btn-color-gray-400 btn-active-icon-primary  w-100`}
                  onClick={() => setShowMobile(true)}
                >
                  <KTSVG
                    path="/media/icons/duotune/general/gen041.svg"
                    className="svg-icon-muted svg-icon-2hx"
                  />
                </button>
              </div>
            )}
          </div>
        </div>

        {showMobile && (
          <div className="col-md-6 fv-row mb-5 mb-md-0">
            <label className="fs-6 fw-bold mb-2" htmlFor="companyPhoneNumber2">
              Company Mobile Number 2
            </label>

            <div className="d-flex gap-2 align-items-center">
              <Field
                type="text"
                className={`form-control form-control-lg form-control-solid input-focus-border-line ${
                  touched["companyPhoneNumber2"] &&
                  errors["companyPhoneNumber2"] &&
                  "is-invalid inValidBorder"
                }`}
                placeholder="Company Mobile Number 2"
                name="companyPhoneNumber2"
                id="companyPhoneNumber2"
                onFocus={() =>
                  scrollToIframeElem(
                    values.companyPhoneNumber2 ? "companyPhoneNumber2" : "3"
                  )
                }
                onBlur={() =>
                  setFieldValue(
                    "companyPhoneNumber2",
                    values.companyPhoneNumber2.trim()
                  )
                }
              />

              <div>
                <button
                  type="button"
                  className={`btn btn-icon btn-sm btn-color-gray-400 btn-active-icon-danger w-100 mt-1`}
                  onClick={() => {
                    setShowMobile(false);
                    setFieldValue("companyPhoneNumber2", "");
                  }}
                >
                  <KTSVG
                    path="/media/icons/duotune/general/gen040.svg"
                    className="svg-icon-muted svg-icon-2hx"
                  />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Company Email */}
      <div className="row">
        <div className="col-md-6 fv-row mb-5">
          <label className="fs-6 fw-bold mb-2" htmlFor="companyEmail">
            Company Email
          </label>
          <div className="d-flex gap-3 align-items-center">
            <Field
              type="text"
              className={`form-control form-control-lg form-control-solid input-focus-border-line`}
              placeholder="Company Email"
              name="companyEmail"
              id="companyEmail"
              onFocus={() =>
                scrollToIframeElem(values.companyEmail ? "companyEmail" : "3")
              }
              onBlur={() =>
                setFieldValue("companyEmail", values.companyEmail.trim())
              }
            />
            {!showEmail && (
              <div>
                <button
                  type="button"
                  className={`btn btn-icon btn-sm btn-color-gray-400 btn-active-icon-primary w-100`}
                  onClick={() => setShowEmail(true)}
                >
                  <KTSVG
                    path="/media/icons/duotune/general/gen041.svg"
                    className="svg-icon-muted svg-icon-2hx"
                  />
                </button>
              </div>
            )}
          </div>
        </div>

        {showEmail && (
          <div className="col-md-6 fv-row mb-5">
            <label className="fs-6 fw-bold mb-2" htmlFor="companyEmail2">
              Company Email 2
            </label>
            <div className="d-flex gap-3 align-items-center">
              <Field
                type="text"
                className={`form-control form-control-lg form-control-solid input-focus-border-line`}
                placeholder="Company Email 2"
                name="companyEmail2"
                id="companyEmail2"
                onFocus={() =>
                  scrollToIframeElem(
                    values.companyEmail2 ? "companyEmail2" : "3"
                  )
                }
                onBlur={() =>
                  setFieldValue("companyEmail2", values.companyEmail2.trim())
                }
              />

              <div>
                <button
                  type="button"
                  className={`btn btn-icon btn-sm btn-color-gray-400 btn-active-icon-danger w-100 mt-1`}
                  onClick={() => {
                    setShowEmail(false);
                    setFieldValue("companyEmail2", "");
                  }}
                >
                  <KTSVG
                    path="/media/icons/duotune/general/gen040.svg"
                    className="svg-icon-muted svg-icon-2hx"
                  />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Business Address */}
      <div className="row">
        <div className="col-12 fv-row">
          <label className="fs-6 fw-bold mb-2" htmlFor="businessAddress">
            Business Address
          </label>
          <Field
            as="textarea"
            className={`form-control form-control-lg form-control-solid input-focus-border-line ${
              touched["businessAddress"] &&
              errors["businessAddress"] &&
              "is-invalid inValidBorder"
            }`}
            placeholder="Business Address"
            name="businessAddress"
            id="businessAddress"
            onFocus={() => {
              scrollToIframeElem(
                values.businessAddress ? "businessAddress" : "3"
              );
            }}
            onBlur={() =>
              setFieldValue("businessAddress", values.businessAddress.trim())
            }
          />
        </div>
      </div>
    </>
  );
};
export default BusinessInformation;
