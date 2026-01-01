import {
  ErrorMessage,
  Field,
  FormikHelpers,
  FormikState,
  FormikValues,
  useFormikContext,
} from "formik";

import { KTSVG } from "@src/_metronic/helpers";
import { useEffect, useState } from "react";
import { scrollToIframeElem } from "../cardVariables";

const ContactInformation = () => {
  const {
    values,
    setFieldValue,
    errors,
    touched,
  }: FormikState<FormikValues> & FormikHelpers<FormikValues> =
    useFormikContext();

  const [showMobile, setShowMobile] = useState(
    values.phoneNumber2 ? true : false
  );
  const [showEmail, setShowEmail] = useState(values.email2 ? true : false);

  return (
    <>
      {/* First Name && Last Name */}
      <div className="row">
        <div className="col-md-6 fv-row mb-5">
          <label className="required fs-6 fw-bold mb-2" htmlFor="firstName">
            First Name
          </label>
          <Field
            type="text"
            className={`form-control form-control-lg form-control-solid input-focus-border-line ${
              touched["firstName"] &&
              errors["firstName"] &&
              "is-invalid inValidBorder"
            }`}
            placeholder="First Name"
            id="firstName"
            name="firstName"
            onFocus={() =>
              scrollToIframeElem(
                values.firstName || values.lastName ? "full-name" : "1"
              )
            }
            value={values.firstName}
            onChange={(e: any) => {
              setFieldValue("showPersonalInfo", true);
              setFieldValue("firstName", e.target.value);
              const cn = values.cardName;
              const isCardName =
                !cn ||
                cn == values.firstName ||
                cn == values.lastName ||
                cn == `${values.firstName} ${values.lastName}`;
              if (isCardName) {
                setFieldValue(
                  "cardName",
                  values.lastName
                    ? `${e.target.value} ${values.lastName}`
                    : `${e.target.value}`
                );
              }
            }}
            onBlur={() => setFieldValue("firstName", values.firstName.trim())}
          />
          <div className="fv-plugins-message-container">
            <ErrorMessage
              name="firstName"
              component="div"
              className="fv-help-block"
            />
          </div>
        </div>

        <div className="col-md-6 fv-row mb-5">
          <label className="required fs-6 fw-bold mb-2" htmlFor="lastName">
            Last Name
          </label>
          <Field
            type="text"
            className={`form-control form-control-lg form-control-solid input-focus-border-line ${
              touched["lastName"] &&
              errors["lastName"] &&
              "is-invalid inValidBorder"
            }`}
            placeholder="Last Name"
            id="lastName"
            name="lastName"
            onFocus={() =>
              scrollToIframeElem(
                values.firstName || values.lastName ? "full-name" : "1"
              )
            }
            value={values.lastName}
            onChange={(e: any) => {
              setFieldValue("showPersonalInfo", true);
              setFieldValue("lastName", e.target.value);
              const cn = values.cardName;
              const isCardName =
                !cn ||
                cn == values.firstName ||
                cn == values.lastName ||
                cn == `${values.firstName} ${values.lastName}`;
              if (isCardName) {
                setFieldValue(
                  "cardName",
                  values.firstName
                    ? `${values.firstName} ${e.target.value}`
                    : `${e.target.value}`
                );
              }
            }}
            onBlur={() => setFieldValue("lastName", values.lastName.trim())}
          />
          <div className="fv-plugins-message-container">
            <ErrorMessage
              name="lastName"
              component="div"
              className="fv-help-block"
            />
          </div>
        </div>
      </div>

      {/* Designation */}
      <div className="row">
        <div className="fv-row mb-5">
          <label className="fs-6 fw-bold mb-2" htmlFor="designation">
            Designation
          </label>
          <Field
            as="textarea"
            type="text"
            className={`form-control form-control-lg form-control-solid input-focus-border-line`}
            placeholder="Designation"
            name="designation"
            id="designation"
            onFocus={() =>
              scrollToIframeElem(values.designation ? "designation" : "1")
            }
            onBlur={() =>
              setFieldValue("designation", values.designation.trim())
            }
          />
        </div>
      </div>

      {/* Mobile Number */}
      <div className="row">
        <div className="col-md-6 fv-row mb-5">
          <label className="fs-6 fw-bold mb-2" htmlFor="phoneNumber">
            Mobile Number
          </label>

          <div className="d-flex align-items-center gap-2">
            <Field
              type="text"
              className={`form-control form-control-lg form-control-solid input-focus-border-line ${
                touched["phoneNumber"] &&
                errors["phoneNumber"] &&
                "is-invalid inValidBorder"
              }`}
              placeholder="Mobile Number"
              id="phoneNumber"
              name="phoneNumber"
              onFocus={() =>
                scrollToIframeElem(values.phoneNumber ? "phoneNumber" : "1")
              }
              onBlur={() =>
                setFieldValue("phoneNumber", values.phoneNumber.trim())
              }
            />

            {!showMobile && (
              <div>
                <button
                  type="button"
                  className={`btn btn-icon btn-sm btn-color-gray-400 btn-active-icon-primary w-100 mt-1`}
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

          <div className="fv-plugins-message-container">
            <ErrorMessage
              name="phoneNumber2"
              component="div"
              className="fv-help-block"
            />
          </div>
        </div>

        {showMobile && (
          <div className="col-md-6 fv-row mb-5">
            <label className="fs-6 fw-bold mb-2" htmlFor="phoneNumber2">
              Mobile Number 2
            </label>

            <div className="d-flex align-items-center gap-2">
              <Field
                type="text"
                className={`form-control form-control-lg form-control-solid input-focus-border-line ${
                  touched["phoneNumber2"] &&
                  errors["phoneNumber2"] &&
                  "is-invalid inValidBorder"
                }`}
                placeholder="Mobile Number 2"
                id="phoneNumber2"
                name="phoneNumber2"
                onFocus={() =>
                  scrollToIframeElem(values.phoneNumber2 ? "phoneNumber2" : "1")
                }
                onBlur={() =>
                  setFieldValue("phoneNumber2", values.phoneNumber2.trim())
                }
              />
              <div>
                <button
                  type="button"
                  className={`btn btn-icon btn-sm btn-color-gray-400 btn-active-icon-danger w-100 mt-1`}
                  onClick={() => {
                    setShowMobile(false);
                    setFieldValue("phoneNumber2", "");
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

      {/* Email */}
      <div className="row">
        <div className="col-md-6 fv-row mb-5 mb-md-0">
          <label className="fs-6 fw-bold mb-2" htmlFor="email">
            Email
          </label>

          <div className="d-flex align-items-center gap-2">
            <Field
              type="email"
              className={`form-control form-control-lg form-control-solid input-focus-border-line ${
                touched["email"] &&
                errors["email"] &&
                "is-invalid inValidBorder"
              }`}
              placeholder="Email"
              id="email"
              name="email"
              onFocus={() => scrollToIframeElem(values.email ? "email" : "1")}
              onBlur={() => setFieldValue("email", values.email.trim())}
            />

            {!showEmail && (
              <div>
                <button
                  type="button"
                  className={`btn btn-icon btn-sm btn-color-gray-400 btn-active-icon-primary w-100 mt-1`}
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
          <div className="col-md-6 fv-row">
            <label className="fs-6 fw-bold mb-2" htmlFor="email2">
              Email 2
            </label>

            <div className="d-flex align-items-center gap-2">
              <Field
                type="email"
                className={`form-control form-control-lg form-control-solid input-focus-border-line ${
                  touched["email2"] &&
                  errors["email2"] &&
                  "is-invalid inValidBorder"
                }`}
                placeholder="Email 2"
                id="email2"
                name="email2"
                onFocus={() =>
                  scrollToIframeElem(values.email2 ? "email2" : "1")
                }
                onBlur={() => setFieldValue("email2", values.email2.trim())}
              />

              <div>
                <button
                  type="button"
                  className={`btn btn-icon btn-sm btn-color-gray-400 btn-active-icon-danger w-100 mt-1`}
                  onClick={() => {
                    setShowEmail(false);
                    setFieldValue("email2", "");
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
    </>
  );
};
export default ContactInformation;
