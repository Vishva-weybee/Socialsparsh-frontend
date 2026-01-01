import React from "react";
import { InputImage } from "../../common/InputImage/InputImage";
import { ErrorMessage, Field } from "formik";
import axios from "axios";
import { CMS_USER_IMG } from "../../../../helpers/config";
export interface props {
  values: any;
  setFieldValue: any;

  onChangeFun: Function;
  errors: any;
  touched: any;
}

const BusinessDetails: React.FC<props> = ({
  values,
  setFieldValue,

  onChangeFun,
  errors,
  touched,
}) => {
  return (
    <>
      {/* logo */}
      <div className="row mb-6">
        <label className="col-lg-4 col-form-label fw-bold fs-6 required">
          Logo
        </label>
        <div className="col-lg-8">
          <InputImage
            name={`logo`}
            disabled={false}
            setFieldValue={setFieldValue}
            onChangeFun={onChangeFun}
            defaultValue={`${values.logo}?v=${Math.random()}`}
            acceptableFileType={".jpg, .jpeg, .png"}
            crop={true}
            isWeb={true}
          />
          <div className="fv-plugins-message-container">
            <ErrorMessage
              name={`logo`}
              component="div"
              className="fv-help-block"
            />
          </div>
        </div>
      </div>

      {/* Site Title  */}
      <div className="row mb-6">
        <label className="col-lg-4 col-form-label fw-bold fs-6 required">
          Site Title
        </label>
        <div className="col-lg-8 fv-row">
          <Field
            type="text"
            name={`siteTitle`}
            className={`form-control form-control-lg form-control-solid input-focus-border-line ${
              touched["siteTitle"] &&
              errors["siteTitle"] &&
              "is-invalid inValidBorder"
            }`}
            placeholder={`Site Title`}
          />
          <div className="fv-plugins-message-container">
            <ErrorMessage
              name={`siteTitle`}
              component="div"
              className="fv-help-block"
            />
          </div>
        </div>
      </div>

      {/* Keyline */}
      <div className="row mb-6">
        <label className="col-lg-4 col-form-label fw-bold fs-6 required">
          Key Line
        </label>
        <div className="col-lg-8 fv-row">
          <Field
            type="text"
            name={`keyLine`}
            className={`form-control form-control-lg form-control-solid input-focus-border-line ${
              touched["keyLine"] &&
              errors["keyLine"] &&
              "is-invalid inValidBorder"
            }`}
            placeholder={`Key Line`}
          />
          <div className="fv-plugins-message-container">
            <ErrorMessage
              name={`keyLine`}
              component="div"
              className="fv-help-block"
            />
          </div>
        </div>
      </div>

      {/* Favicon */}
      <div className="row mb-6">
        <label className="col-lg-4 col-form-label fw-bold fs-6 required">
          Favicon
        </label>
        <div className="col-lg-8">
          <InputImage
            name={`favicon`}
            disabled={false}
            setFieldValue={setFieldValue}
            onChangeFun={onChangeFun}
            defaultValue={`${values.favicon}?v=${Math.random()}`}
            acceptableFileType={".jpg, .jpeg, .png"}
            crop={true}
            isWeb={true}
          />
          <div className="fv-plugins-message-container">
            <ErrorMessage
              name={`favicon`}
              component="div"
              className="fv-help-block"
            />
          </div>
        </div>
      </div>

      {/* brochure */}
      <div className="row mb-6">
        <div className="col-lg-4 col-form-label fw-bold fs-6">
          Brochure File
        </div>
        {!values.brochure && (
          <div className="col-lg-8">
            <input
              className="form-control form-control-lg form-control-solid"
              type="file"
              name={`brochure`}
              accept="application/pdf"
              onChange={async (event: any) => {
                setFieldValue(`brochureName`, event.target.files[0].name);

                const formData = new FormData();
                formData.append("file", event.target.files[0]);
                try {
                  const { data } = await axios.post(CMS_USER_IMG, formData);
                  setFieldValue("brochure", data.data);
                } catch (err: any) {}
              }}
            />
          </div>
        )}
        {values.brochure && (
          <div className="col-lg-8 fv-row">
            <div className="d-flex gap-3 align-items-center justify-content-between p-4 shadow-sm rounded-2">
              <div className="fs-6 fw-semibold text-dark text-hover-primary upload-file-name text-truncate ">
                {values.brochureName}
              </div>
              <button
                className="btn p-0"
                onClick={() => setFieldValue("brochure", "")}
              >
                <i className="text-hover-primary fa fa-solid fa-trash fs-6"></i>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Description */}
      <div className="row mb-6">
        <label className="col-lg-4 col-form-label fw-bold fs-6 required">
          Description
        </label>
        <div className="col-lg-8 fv-row">
          <Field
            as="textarea"
            name={`description`}
            className={`form-control form-control-lg form-control-solid input-focus-border-line ${
              touched["description"] &&
              errors["description"] &&
              "is-invalid inValidBorder"
            }`}
            row={50}
            placeholder={`Description`}
          />
          <div className="fv-plugins-message-container">
            <ErrorMessage
              name={`description`}
              component="div"
              className="fv-help-block"
            />
          </div>
        </div>
      </div>

      {/* Address */}
      <div className="row mb-6">
        <label className="col-lg-4 col-form-label fw-bold fs-6 required">
          Address Line 1
        </label>
        <div className="col-lg-8 fv-row">
          <Field
            name={`address1`}
            className={`form-control form-control-lg form-control-solid input-focus-border-line ${
              touched["address1"] &&
              errors["address1"] &&
              "is-invalid inValidBorder"
            }`}
            row={50}
            placeholder={`Address Line 1`}
          />
          <div className="fv-plugins-message-container">
            <ErrorMessage
              name={`address1`}
              component="div"
              className="fv-help-block"
            />
          </div>
        </div>
      </div>
      <div className="row mb-6">
        <label className="col-lg-4 col-form-label fw-bold fs-6 required">
          Address Line 2
        </label>
        <div className="col-lg-8 fv-row">
          <Field
            name={`address2`}
            className={`form-control form-control-lg form-control-solid input-focus-border-line ${
              touched["address2"] &&
              errors["address2"] &&
              "is-invalid inValidBorder"
            }`}
            row={50}
            placeholder={`Address Line 2`}
          />
          <div className="fv-plugins-message-container">
            <ErrorMessage
              name={`address2`}
              component="div"
              className="fv-help-block"
            />
          </div>
        </div>
      </div>
      <div className="row mb-6">
        <label className="col-lg-4 col-form-label fw-bold fs-6 required">
          Address Line 3
        </label>
        <div className="col-lg-8 fv-row">
          <Field
            type={"text"}
            name={`postalCode`}
            className={`form-control form-control-lg form-control-solid input-focus-border-line ${
              touched["postalCode"] &&
              errors["postalCode"] &&
              "is-invalid inValidBorder"
            }`}
            placeholder={`Address Line 3`}
          />
          <div className="fv-plugins-message-container">
            <ErrorMessage
              name={`postalCode`}
              component="div"
              className="fv-help-block"
            />
          </div>
        </div>
      </div>

      {/* Email */}
      <div className="row mb-6">
        <label className="col-lg-4 col-form-label fw-bold fs-6 required">
          Email{" "}
        </label>
        <div className="col-lg-8 fv-row">
          <Field
            type="text"
            name={`email`}
            className={`form-control form-control-lg form-control-solid input-focus-border-line ${
              touched["email"] && errors["email"] && "is-invalid inValidBorder"
            }`}
            placeholder={`Email`}
          />
          <div className="fv-plugins-message-container">
            <ErrorMessage
              name={`email`}
              component="div"
              className="fv-help-block"
            />
          </div>
        </div>
      </div>

      {/* Mobile Number */}
      <div className="row">
        <label className="col-lg-4 col-form-label fw-bold fs-6 required">
          Mobile Number
        </label>
        <div className="col-lg-8 fv-row">
          <Field
            type="text"
            name={`mobileNumber`}
            className={`form-control form-control-lg form-control-solid input-focus-border-line ${
              touched["mobileNumber"] &&
              errors["mobileNumber"] &&
              "is-invalid inValidBorder"
            }`}
            placeholder={`Mobile Number`}
          />
          <div className="fv-plugins-message-container">
            <ErrorMessage
              name={`mobileNumber`}
              component="div"
              className="fv-help-block"
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default BusinessDetails;
