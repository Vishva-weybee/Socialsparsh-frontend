import { Field } from "formik";
import React, { useEffect } from "react";
import makeAnimated from "react-select/animated";
import Select from "react-select";
import { googleLanguage } from "../../../../helpers/globalVariables";
import { connect } from "react-redux";
import { getFont } from "../../../../reducers/socialReducers/template/templateAction";
import { getFontsAction } from "../../../../reducers/cmsReducers/websiteForm/websiteFormAction";
import DemoFonts from "../../common/DemoFonts";
import WebFont from "webfontloader";

export interface props {
  values: any;
  setFieldValue: any;

  onChangeFun: Function;
  errors: any;
  touched: any;

  getFonts: Function;
  loading: boolean;
  fonts: any;
  getFontDispatch: Function;
  fontListData: any;
}

const GeneralSettings: React.FC<props> = ({
  values,
  setFieldValue,

  onChangeFun,
  loading,
  getFonts,
  fonts,
  fontListData,
  getFontDispatch,
}) => {
  const animatedComponents = makeAnimated();
  useEffect(() => {
    getFonts();
    getFontDispatch();
  }, []);

  // load google fonts
  useEffect(() => {
    if (fontListData.fontList.data) {
      WebFont.load({
        google: {
          families: fontListData.fontList.data.map((font: any) => font.name),
        },
      });
    }
  }, [fontListData.fontList.data]);

  const validateCustomTag = (
    field: string,
    startTag: string,
    endTag: string
  ) => {
    if (
      values[field] != "" &&
      !(
        values[field]
          ?.split(" ")
          .join("")
          .toLowerCase()
          .startsWith(startTag, 0) &&
        values[field]?.split(" ").join("").toLowerCase().endsWith(endTag)
      )
    ) {
      setFieldValue(`${field}`, `${startTag}${values[field]}${endTag}`);
    }
  };
  return (
    <>
      {/* color  */}
      <div className="row mb-6">
        <label className="col-lg-4 col-form-label fw-bold fs-6">Color</label>

        <div className="col-lg-8 fv-row justify-content-start d-flex align-items-center">
          <Field type="color" name="primaryColor" className="me-4" />

          <Field type="color" name="secondaryColor" className="me-4" />

          <Field type="color" name="bgColor" className="me-4" />
        </div>
      </div>
      {/* fonts */}
      <div className="row mb-6">
        <label className="col-lg-4 col-form-label fw-bold fs-6">
          Primary Font
        </label>
        <div className="col-lg-8 fv-row">
          <Select
            closeMenuOnSelect={true}
            options={fontListData?.fontList?.data?.map((x: any) => {
              return { label: x.name, value: x.name };
            })}
            defaultValue={{
              label: values.primaryFont,
              value: values.primaryFont,
            }}
            menuPlacement="auto"
            components={animatedComponents}
            onChange={(selected: any) => {
              setFieldValue(`primaryFont`, selected.value);
            }}
          />
          <DemoFonts fontStyle={values.primaryFont} />
        </div>
      </div>

      <div className="row mb-6">
        <label className="col-lg-4 col-form-label fw-bold fs-6">
          Secondary Font
        </label>
        <div className="col-lg-8 fv-row">
          <Select
            closeMenuOnSelect={true}
            options={fontListData?.fontList?.data?.map((x: any) => {
              return { label: x.name, value: x.name };
            })}
            defaultValue={{
              label: values.secondaryFont,
              value: values.secondaryFont,
            }}
            menuPlacement="auto"
            components={animatedComponents}
            onChange={(selected: any) => {
              setFieldValue(`secondaryFont`, selected.value);
            }}
          />
          <DemoFonts fontStyle={values.secondaryFont} />
        </div>
      </div>
      {/* Updates Page Title Singular */}
      {/* <div className="row mb-6">
        <label className="col-lg-4 col-form-label fw-bold fs-6">
          Updates Page Title Singular
        </label>
        <div className="col-lg-8 fv-row">
          <Field
            // as="text"
            name={`updateSingular`}
            className="form-control form-control-lg form-control-solid input-focus-border-line"
            placeholder={`Updates Page Title Singular`}
          />
        </div>
      </div> */}
      {/* Updates Page Title Plural */}
      <div className="row mb-6">
        <label className="col-lg-4 col-form-label fw-bold fs-6">
          Updates Page Title
        </label>
        <div className="col-lg-8 fv-row">
          <Field
            // as="text"
            name={`updatePlural`}
            className="form-control form-control-lg form-control-solid input-focus-border-line"
            placeholder={`Updates Page Title`}
          />
        </div>
      </div>
      {/* facebookPixel */}
      <div className="row mb-6">
        <label className="col-lg-4 col-form-label fw-bold fs-6">
          Facebook Pixel
        </label>
        <div className="col-lg-8 fv-row">
          <Field
            as="textarea"
            name={`facebookPixel`}
            className="form-control form-control-lg form-control-solid input-focus-border-line"
            row={50}
            placeholder={`Facebook Pixel`}
          />
        </div>
      </div>
      {/* googleAnalytics */}
      <div className="row mb-6">
        <label className="col-lg-4 col-form-label fw-bold fs-6">
          Google Analytics
        </label>
        <div className="col-lg-8 fv-row">
          <Field
            as="textarea"
            name={`googleAnalytics`}
            className="form-control form-control-lg form-control-solid input-focus-border-line"
            row={50}
            placeholder={`Google Analytics`}
          />
        </div>
      </div>
      {/* customCss */}
      <div className="row mb-6">
        <label className="col-lg-4 col-form-label fw-bold fs-6">
          Custom CSS
          <span
            data-tooltip={"Add your styles inside <style> tag"}
            className="ms-2"
          >
            <i className="fa-solid fa-circle-info" />
          </span>
        </label>
        <div className="col-lg-8 fv-row">
          <Field
            as="textarea"
            name={`customCss`}
            className="form-control form-control-lg form-control-solid input-focus-border-line"
            row={50}
            placeholder={`Custom CSS`}
            // onBlur={() => {
            //   validateCustomTag("customCss", "<style>", "</style>");
            // }}
          />
        </div>
      </div>
      {/* customJs */}
      <div className="row mb-6">
        <label className="col-lg-4 col-form-label fw-bold fs-6">
          Custom JS
          <span
            data-tooltip={"Add your script inside <script> tag"}
            className="ms-2"
          >
            <i className="fa-solid fa-circle-info" />
          </span>
        </label>
        <div className="col-lg-8 fv-row">
          <Field
            as="textarea"
            name={`customJs`}
            className="form-control form-control-lg form-control-solid input-focus-border-line"
            row={50}
            placeholder={`Custom JS`}
            // onBlur={() => {
            //   validateCustomTag("customJs", "<script>", "</script>");
            // }}
          />
        </div>
      </div>
      {/* googleTranslatelanguage */}
      {values && (
        <div className="row d-flex align-items-center">
          <label className="col-lg-4 col-form-label fw-bold fs-6">
            Google Translate Language
          </label>
          <div className="col-lg-8 fv-row">
            <Select
              closeMenuOnSelect={false}
              options={googleLanguage}
              defaultValue={
                values?.googleTranslatelanguageArr &&
                JSON.parse(values.googleTranslatelanguageArr)
              }
              isMulti
              menuPlacement="auto"
              minMenuHeight={300}
              components={animatedComponents}
              onChange={(selected: any) => {
                setFieldValue(
                  `googleTranslatelanguage`,
                  selected.map((x: any) => x.value).toString()
                );
                setFieldValue(
                  `googleTranslatelanguageArr`,
                  JSON.stringify(selected)
                );
              }}
            />
          </div>
        </div>
      )}
    </>
  );
};

const mapStateToProps = (state: any) => {
  return {
    fonts: state.getFontsReducer.fonts,
    loading: state.getFontsReducer.loading,
    error: state.getFontsReducer.error,
    fontListData: state.fontFamilyReducer,
  };
};

const mapDispatchToProps = (dispatch: any) => {
  return {
    getFonts: () => dispatch(getFontsAction()),
    getFontDispatch: () => dispatch(getFont()),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(GeneralSettings);
