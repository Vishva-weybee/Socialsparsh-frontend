import { getPlaceholder } from "@src/app/components/pages/card/helper";
import { ErrorMessage, Field } from "formik";
import React from "react";

export interface props {
  values: any;
  setFieldValue: any;
  onChangeFun: Function;
  errors: any;
  touched: any;
}

const SocialMedia: React.FC<props> = ({ values }) => {
  return (
    <>
      {/* Whatsapp */}
      <div className="row mb-6">
        <label className="col-lg-4 col-form-label fw-bold fs-6">WhatsApp</label>
        <div className="col-lg-8 fv-row">
          <div className="input-group">
            <Field
              type="text"
              name={`whatsApp`}
              className={`form-control  form-control-solid`}
              placeholder={`${getPlaceholder(7)}`}
            />
          </div>
          <div className="fv-plugins-message-container">
            <ErrorMessage
              name={`whatsApp`}
              component="div"
              className="fv-help-block"
            />
          </div>
        </div>
      </div>
      {/* facebook */}
      <div className="row mb-6">
        <label className="col-lg-4 col-form-label fw-bold fs-6">Facebook</label>
        <div className="col-lg-8 fv-row">
          <div className="input-group">
            <Field
              type="text"
              name={`facebook`}
              className={`form-control  form-control-solid`}
              placeholder={`${getPlaceholder(1)}`}
            />
          </div>
          <div className="fv-plugins-message-container">
            <ErrorMessage
              name={`facebook`}
              component="div"
              className="fv-help-block"
            />
          </div>
        </div>
      </div>
      {/* instagram */}
      <div className="row mb-6">
        <label className="col-lg-4 col-form-label fw-bold fs-6">
          Instagram
        </label>
        <div className="col-lg-8 fv-row">
          <div className="input-group">
            <Field
              type="text"
              name={`instagram`}
              className={`form-control  form-control-solid`}
              placeholder={`${getPlaceholder(2)}`}
            />
          </div>

          <div className="fv-plugins-message-container">
            <ErrorMessage
              name={`instagram`}
              component="div"
              className="fv-help-block"
            />
          </div>
        </div>
      </div>
      {/* linkedIn */}
      <div className="row mb-6">
        <label className="col-lg-4 col-form-label fw-bold fs-6">LinkedIn</label>
        <div className="col-lg-8 fv-row">
          <div className="input-group">
            <Field
              type="text"
              name={`linkedIn`}
              className={`form-control  form-control-solid`}
              placeholder={`${getPlaceholder(4)}`}
            />
          </div>

          <div className="fv-plugins-message-container">
            <ErrorMessage
              name={`linkedIn`}
              component="div"
              className="fv-help-block"
            />
          </div>
        </div>
      </div>
      {/* twitter */}
      <div className="row mb-6">
        <label className="col-lg-4 col-form-label fw-bold fs-6">X</label>
        <div className="col-lg-8 fv-row">
          <div className="input-group ">
            <Field
              type="text"
              name={`twitter`}
              className={`form-control  form-control-solid`}
              placeholder={`${getPlaceholder(3)}`}
            />
          </div>
          <div className="fv-plugins-message-container">
            <ErrorMessage
              name={`twitter`}
              component="div"
              className="fv-help-block"
            />
          </div>
        </div>
      </div>
      {/* YouTube */}
      <div className="row mb-6">
        <label className="col-lg-4 col-form-label fw-bold fs-6">YouTube</label>
        <div className="col-lg-8 fv-row">
          <div className="input-group">
            <Field
              type="text"
              name={`youTube`}
              className={`form-control form-control-solid`}
              placeholder={`https://www.youtube.com/{youtube handle}`}
            />
          </div>
          <div className="fv-plugins-message-container">
            <ErrorMessage
              name={`youTube`}
              component="div"
              className="fv-help-block"
            />
          </div>
        </div>
      </div>
      {/* Address*/}
      <div className="row">
        <label className="col-lg-4 col-form-label fw-bold fs-6">Address</label>
        <div className="col-lg-8 fv-row">
          <div className="input-group">
            <Field
              type="text"
              name={`googleMap`}
              className={`form-control  form-control-solid`}
              placeholder={`${getPlaceholder(6)}`}
            />
          </div>
          <div className="fv-plugins-message-container">
            <ErrorMessage
              name={`googleMap`}
              component="div"
              className="fv-help-block"
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default SocialMedia;
