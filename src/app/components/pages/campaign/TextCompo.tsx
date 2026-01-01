import { getFieldWidth } from "@src/app/helpers/helperFunction";
import {
  Field,
  FormikHelpers,
  FormikState,
  FormikValues,
  useFormikContext,
} from "formik";
import React from "react";

interface PropsModel {
  fontData: any;
  name: string;
  index: number;
}

export const TextCompo: React.FC<PropsModel> = ({ fontData, name, index }) => {
  const {
    setValues,
    values,
    setFieldValue,
  }: FormikState<FormikValues> & FormikHelpers<FormikValues> =
    useFormikContext();

  const handleAlignChange = (e: any) => {
    setValues({
      ...values,
      [name]: { ...values[name], align: e.target.value },
    });
  };

  return (
    <div className="draggable-item">
      {/* CollectData */}
      <div className="row">
        <div className="col-6">
          <div className="form-check  mb-6">
            <label
              className="form-check-label fs-6 text-dark"
              htmlFor={`${name}.collectData.${index}`}
            >
              Collect Data
            </label>
            <Field
              type="checkbox"
              className={`form-check-input`}
              name={`${name}.collectData`}
              id={`${name}.collectData.${index}`}
              onChange={(event: any) => {
                setFieldValue(`${name}.collectData`, event.target.checked);
                setFieldValue(`${name}.isDisplay`, event.target.checked);
              }}
            />
          </div>
        </div>
        <div className="col-6">
          <div className="form-check  mb-6">
            <label
              className="form-check-label fs-6 text-dark"
              htmlFor={`${name}.isDisplay.${index}`}
            >
              Display On Image
            </label>
            <Field
              type="checkbox"
              className={`form-check-input`}
              name={`${name}.isDisplay`}
              id={`${name}.isDisplay.${index}`}
              onChange={(event: any) => {
                if (event.target.checked === true) {
                  setFieldValue(`${name}.collectData`, event.target.checked);
                }
                setFieldValue(`${name}.isDisplay`, event.target.checked);
              }}
            />
          </div>
        </div>
        {/* Caption */}
        {(values[`${name}`].isDisplay || values[`${name}`].collectData) && (
          <div className="col-12">
            <div className="row align-items-center mb-3">
              <label
                className="form-label col-md-2 col-12 fs-6 m-0"
                htmlFor={`${name}.caption.${index}`}
              >
                Caption
              </label>
              <div className="col-md-10 col-12">
                <Field
                  type="text"
                  className={`form-control form-control-sm input-focus-border-line`}
                  name={`${name}.caption`}
                  id={`${name}.caption.${index}`}
                />
              </div>
            </div>
          </div>
        )}
        {/* X */}
        {values[`${name}`].isDisplay && (
          <div className="col-12 col-sm-6">
            <div className="row align-items-center mb-3">
              <label
                className="form-label col-md-3 col-12 fs-6 m-0"
                htmlFor={`${name}.x.${index}`}
              >
                X
              </label>
              <div className="col-md-9 col-12">
                <Field
                  type="number"
                  className={`form-control form-control-sm input-focus-border-line`}
                  name={`${name}.x`}
                  min={0}
                  id={`${name}.x.${index}`}
                  onChange={(e:any) => {
                    setFieldValue(`${name}.x`, Math.floor(e.target.value)); 
                  }}
                />
              </div>
            </div>
          </div>
        )}
        {/* Y */}
        {values[`${name}`].isDisplay && (
          <div className="col-12 col-sm-6">
            <div className="row align-items-center mb-3">
              <label
                className="form-label col-md-3 col-12 fs-6 m-0"
                htmlFor={`${name}.y.${index}`}
              >
                Y
              </label>
              <div className="col-md-9 col-12">
                <Field
                  type="number"
                  className={`form-control form-control-sm input-focus-border-line`}
                  name={`${name}.y`}
                  min={0}
                  id={`${name}.y.${index}`}
                  onChange={(e:any) => {
                    setFieldValue(`${name}.y`, Math.floor(e.target.value)); 
                  }}
                />
              </div>
            </div>
          </div>
        )}
        {/* Font */}
        {values[`${name}`].isDisplay && (
          <div className="col-12 col-sm-6">
            <div className="row align-items-center mb-3">
              <label
                className="form-label col-md-3 col-12 fs-6 m-0"
                htmlFor={`${name}.font.${index}`}
              >
                Font
              </label>
              <div className="col-md-9 col-12">
                <Field
                  as="select"
                  name={`${name}.font`}
                  className="form-select form-select-sm"
                  id={`${name}.font.${index}`}
                  onChange={(e: any) => {
                    setValues({
                      ...values,
                      [name]: {
                        ...values[name],
                        font: e.target.value,
                      },
                    });
                  }}
                >
                  {fontData?.map((font: any, index: number) => {
                    return (
                      <option
                        key={index}
                        value={font.name}
                        id={font.name}
                        style={{ fontFamily: font.name, padding: 2 }}
                      >
                        {font.name}
                      </option>
                    );
                  })}
                </Field>
              </div>
            </div>
          </div>
        )}
        {/* Color */}
        {values[`${name}`].isDisplay && (
          <div className="col-sm-6 col-12">
            <div className="row align-items-center mb-3">
              <label
                className="form-label col-md-3 col-12 fs-6 m-0"
                htmlFor={`${name}.color.${index}`}
              >
                Color
              </label>
              <div className="col-md-9 col-12">
                <Field
                  default="#ffffff"
                  type="color"
                  className="form-control form-control-lg input-focus-border-line p-2 min-h-40px"
                  name={`${name}.color`}
                  id={`${name}.color.${index}`}
                />
              </div>
            </div>
          </div>
        )}
        {/* Align / Preference */}
        {values[`${name}`].isDisplay && (
          <div className="col-12 col-sm-6 mb-sm-0 mb-3">
            <div className="row align-items-center mb-3">
              <label
                className="form-label col-md-3 col-12 fs-6 m-0"
                htmlFor={`${name}.align.${index}`}
              >
                Align
              </label>
              <div className="col-md-9 col-12">
                <Field
                  as="select"
                  name={`${name}.align`}
                  className="form-select form-select-sm"
                  id={`${name}.align.${index}`}
                  onChange={(e: any) => handleAlignChange(e)}
                >
                  <option value="left">Left</option>
                  <option value="center">Center</option>
                  <option value="right">Right</option>
                </Field>
              </div>
            </div>
          </div>
        )}
        {/* Box Width */}
        {values[`${name}`].isDisplay && (
          <div className="col-12 col-sm-6 mb-sm-0 mb-3">
            <div className="row align-items-center">
              <label
                className="form-label col-12 col-md-3 fs-6 m-0"
                htmlFor={`${name}.width.${index}`}
              >
                Width
              </label>
              <div className="col-12 col-md-9">
                <Field
                  type={"number"}
                  name={`${name}.width`}
                  id={`${name}.width.${index}`}
                  className="form-control form-control-sm input-focus-border-line"
                  min={5}
                />
              </div>
            </div>
          </div>
        )}
        {/* Size */}
        {values[`${name}`].isDisplay && (
          <div className="col-12 col-sm-8">
            <div className="row align-items-center mb-3">
              <label
                className="form-label col-12 col-md-2 fs-6 m-0"
                htmlFor={`${name}.size.${index}`}
              >
                Size
              </label>
              <div className="col">
                <Field
                  type="range"
                  className="form-range"
                  name={`${name}.size`}
                  id={`${name}.size.${index}`}
                  min={1}
                />
              </div>
              <div className="col-3">
                <Field
                  type="number"
                  className={`form-control form-control-sm input-focus-border-line`}
                  name={`${name}.size`}
                  max={100}
                  min={1}
                />
              </div>
            </div>
          </div>
        )}
        {/* Bold */}
        {values[`${name}`].isDisplay && (
          <div className="col-6 col-sm-2">
            <div className="form-check mt-2">
              <label
                className="form-check-label fs-6 text-dark"
                htmlFor={`${name}.isBold.${index}`}
              >
                Bold
              </label>
              <Field
                type="checkbox"
                className={`form-check-input`}
                name={`${name}.isBold`}
                id={`${name}.isBold.${index}`}
              />
            </div>
          </div>
        )}
        {/* Wrap */}
        {values[`${name}`].isDisplay && (
          <div className="col-6 col-sm-2">
            <div className="form-check mt-2">
              <label
                className="form-check-label fs-6 text-dark"
                htmlFor={`${name}.isWrap.${index}`}
              >
                Wrap
              </label>
              <Field
                type="checkbox"
                className={`form-check-input`}
                name={`${name}.isWrap`}
                id={`${name}.isWrap.${index}`}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
