import React, { useEffect, useRef, useState } from "react";
import CropperModal from "../../commomComponent/common/Modals/CropperModal";
import { ErrorMessage, Field, useFormikContext } from "formik";
import clsx from "clsx";
import { InputImage } from "../../commomComponent/common/InputImage/InputImage";
import { string } from "yup";
import { useLocation } from "react-router";
export interface props {
  values: any;
  errors: any;
  touched: any;
  setFieldValue: any;
  disableInput: any;
}
interface formObject {
  [key: string]: any;
}

const Step1: React.FC<props> = ({
  values,
  setFieldValue,
  disableInput,
  errors,
  touched,
}) => {
  const fileRef = useRef<formObject>();
  const { pathname } = useLocation();

  const { setFieldTouched, setTouched } = useFormikContext();
  useEffect(() => {
    if (
      values?.brandInfo?.length &&
      values?.brandInfo?.find((x: any) => x.name == "Company Logo").value !== ""
    ) {
      // setImage(
      //   values?.brandInfo?.length &&
      //     values?.brandInfo?.find((x: any) => x.name == "Company Logo").value
      // );
    }
  }, [values]);

  return (
    <div>
      {/* Company Logo */}
      <div className="mb-6 row">
        {
          <label className="col-lg-4 col-form-label fw-bold fs-6 required">
            Company Logo
          </label>
        }
        <div className=" col-lg-8">
          <InputImage
            name={`brandInfo.companyLogo`}
            refrence={fileRef}
            disabled={disableInput}
            defaultValue={`${
              values?.brandInfo?.companyLogo
            }?v=${Math.random()}`}
            setFieldValue={setFieldValue}
            isPreview={false}
            crop={true}
            onBlur={() => {
              setTouched({
                ...touched,
                brandInfo: { ...touched.brandInfo, companyLogo: false },
              });
            }}
          />
          <div className="fv-plugins-message-container">
            <ErrorMessage
              name={`brandInfo.companyLogo`}
              component="div"
              className="fv-help-block"
            />
          </div>
        </div>
      </div>
      {/* Default Color */}
      {!pathname.includes("onboarding") && (
        <div className="mb-6 row">
          <label className="col-lg-4 col-form-label fw-bold fs-6 required">
            Default Color
          </label>

          <div className=" col-lg-8">
            <Field
              type="color"
              name="brandInfo.brandColor"
              className="form-control min-h-45px form-control-solid input-focus-border-line w-100px"
            />
            <div className="fv-plugins-message-container">
              <ErrorMessage
                name={`brandInfo.brandColor`}
                component="div"
                className="fv-help-block"
              />
            </div>
          </div>
        </div>
      )}
      {/* Company Name */}
      <div className="mb-6 row">
        {
          <label className="col-lg-4 col-form-label fw-bold fs-6 required">
            Company Name
          </label>
        }
        <div className="col-lg-8">
          <Field
            type={"text"}
            name={`brandInfo.companyName`}
            className={clsx("form-control form-control-solid")}
            placeholder={"Company Name"}
            onBlur={() => {
              setFieldValue(
                `brandInfo.companyName`,
                values.brandInfo.companyName?.trim()
              );
            }}
          />
          <div className="fv-plugins-message-container">
            <ErrorMessage
              name={`brandInfo.companyName`}
              component="div"
              className="fv-help-block"
            />
          </div>
        </div>
      </div>
      {/* Email */}
      <div className="mb-6 row">
        {
          <label className="col-lg-4 col-form-label fw-bold fs-6 required">
            Email
          </label>
        }
        <div className=" col-lg-8">
          <Field
            type={"text"}
            name={`brandInfo.email`}
            className={clsx("form-control form-control-solid")}
            placeholder={"Email"}
            onBlur={() => {
              setFieldValue(`brandInfo.email`, values.brandInfo.email?.trim());
            }}
          />
          <div className="fv-plugins-message-container">
            <ErrorMessage
              name={`brandInfo.email`}
              component="div"
              className="fv-help-block"
            />
          </div>
        </div>
      </div>
      {/* Mobile Number */}
      <div className="mb-6 row">
        {
          <label className="col-lg-4 col-form-label fw-bold fs-6 required">
            Public Mobile Number
          </label>
        }
        <div className=" col-lg-8">
          <Field
            type={"text"}
            name={`brandInfo.mobileNumber`}
            className={clsx("form-control form-control-solid")}
            placeholder={"Public Mobile Number"}
            onBlur={() =>
              setFieldValue(
                `brandInfo.mobileNumber`,
                values.brandInfo.mobileNumber?.trim()
              )
            }
          />
          <div className="fv-plugins-message-container">
            <ErrorMessage
              name={`brandInfo.mobileNumber`}
              component="div"
              className="fv-help-block"
            />
          </div>
        </div>
      </div>
      {/* Webiste */}
      <div className="mb-6 row">
        {
          <label className="col-lg-4 col-form-label fw-bold fs-6">
            Website
          </label>
        }
        <div className=" col-lg-8">
          <Field
            type={"text"}
            name={`brandInfo.website`}
            className={clsx("form-control form-control-solid")}
            placeholder={"Website"}
            onBlur={() =>
              setFieldValue(
                `brandInfo.website`,
                values.brandInfo.website?.trim()
              )
            }
          />
        </div>
      </div>
      {/* Company Address 1*/}
      <div className="mb-6 row">
        {
          <label className="col-lg-4 col-form-label fw-bold fs-6 required">
            Address Line 1
          </label>
        }
        <div className=" col-lg-8">
          <Field
            // as={'textarea'}
            type={"text"}
            name={`brandInfo.address1`}
            className={clsx("form-control form-control-solid")}
            placeholder={"Address Line 1"}
            onBlur={() => {
              setFieldValue(
                "brandInfo.address1",
                values?.brandInfo?.address1?.trim().replace(/,\s*$/, "")
              );
              setFieldTouched(`brandInfo.address1`, true);
            }}
          />
          <div className="fv-plugins-message-container">
            <ErrorMessage
              name={`brandInfo.address1`}
              component="div"
              className="fv-help-block"
            />
          </div>
        </div>
      </div>
      {/* Company Address 2*/}
      <div className="mb-6 row">
        {
          <label className="col-lg-4 col-form-label fw-bold fs-6 required">
            Address Line 2
          </label>
        }
        <div className=" col-lg-8">
          <Field
            // as={'textarea'}
            type={"text"}
            name={`brandInfo.address2`}
            className={clsx("form-control form-control-solid")}
            placeholder={"Address Line 2"}
            onBlur={() => {
              setFieldValue(
                "brandInfo.address2",
                values?.brandInfo?.address2?.trim().replace(/,\s*$/, "")
              );
              setFieldTouched(`brandInfo.address2`, true);
            }}
          />
          <div className="fv-plugins-message-container">
            <ErrorMessage
              name={`brandInfo.address2`}
              component="div"
              className="fv-help-block"
            />
          </div>
        </div>
      </div>
      {/* Company Address 3*/}
      <div className="mb-6 row">
        {
          <label className="col-lg-4 col-form-label fw-bold fs-6 required">
            City, State, Pincode
          </label>
        }
        <div className=" col-lg-8">
          <Field
            // as={'textarea'}
            type={"text"}
            name={`brandInfo.address3`}
            className={clsx("form-control form-control-solid")}
            placeholder={"City, State, Pincode"}
            onBlur={() => {
              setFieldValue(
                "brandInfo.address3",
                values?.brandInfo?.address3?.trim().replace(/,\s*$/, "")
              );
              setFieldTouched(`brandInfo.address3`, true);
            }}
          />
          <div className="fv-plugins-message-container">
            <ErrorMessage
              name={`brandInfo.address3`}
              component="div"
              className="fv-help-block"
            />
          </div>
        </div>
      </div>
      {/*  Business Type */}
      <div className="row mb-6">
        <label className={`col-lg-4 col-form-label fw-bold fs-6 required`}>
          Business Type
        </label>
        <div className="col-lg-8 fv-row">
          <div className="d-flex fw-semibold flex-column flex-lg-row">
            <div className="form-check form-check-custom form-check-solid h-40px me-lg-9">
              <Field
                id={`product`}
                type="radio"
                className="form-check-input cursor-pointer"
                name={`brandInfo.businessType`}
                disabled={disableInput}
                value="Product"
                onChange={() => {
                  setFieldValue(`brandInfo.other`, "");
                  setFieldValue(`brandInfo.businessType`, "Product");
                }}
              />
              <label
                className="form-check-label ms-3 cursor-pointer"
                htmlFor={`product`}
              >
                Product
              </label>
            </div>
            <div className="form-check form-check-custom form-check-solid h-40px me-lg-9">
              <Field
                id={`service`}
                type="radio"
                className="form-check-input cursor-pointer"
                name={`brandInfo.businessType`}
                disabled={disableInput}
                value="Service"
                onChange={() => {
                  setFieldValue(`brandInfo.other`, "");
                  setFieldValue(`brandInfo.businessType`, "Service");
                }}
              />
              <label
                className="form-check-label ms-3 cursor-pointer"
                htmlFor={`service`}
              >
                Service
              </label>
            </div>
            <div className="form-check form-check-custom form-check-solid h-40px">
              <Field
                id={`other`}
                type="radio"
                className="form-check-input cursor-pointer"
                name={`brandInfo.other`}
                disabled={disableInput}
                value={"other"}
                onChange={() => {
                  setFieldValue(
                    `brandInfo.businessType`,
                    values?.brandInfo?.otherType
                      ? values?.brandInfo?.otherType
                      : ""
                  );
                  setFieldValue(`brandInfo.other`, "other");
                }}
              />
              <label
                className="form-check-label mx-3 cursor-pointer"
                htmlFor="other"
              >
                Other
              </label>
              {values?.brandInfo?.other == "other" && (
                <Field
                  type="text"
                  name="brandInfo.businessType"
                  placeholder="Other"
                  className={`form-control form-control-lg form-control-solid mb-lg-0 w-100 input-focus-border-line`}
                />
              )}
            </div>
          </div>
          <div className="fv-plugins-message-container">
            <ErrorMessage
              name={`brandInfo.businessType`}
              component="div"
              className="fv-help-block"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Step1;
