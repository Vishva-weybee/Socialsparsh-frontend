import { InputImage } from "../../../common/InputImage/InputImage";
import { ErrorMessage, Field, useFormikContext } from "formik";
import Testimonial from "./Testimonial";
import Team from "./Team";
import {
  getCommaSeparatedString,
  getNCharacters,
  useScreenWidth,
} from "../../../../../helpers/helperFunction";

import { useAppDispatch, useAppSelector } from "@src/app/hooks/hook";
import { useEffect, useState } from "react";

import Ai from "../../../common/Ai";
import {
  getBrandInfoAction,
  getUserLocationAction,
} from "@src/app/reducers/onBoardingReducers/onboardingAction";
import SeoFields from "../SeoFields";
import { isEmpty } from "lodash";

export interface props {
  values: any;
  setFieldValue: any;

  onChangeFun: Function;
  errors: any;
  touched: any;
}

const About: React.FC<props> = ({
  values,
  setFieldValue,

  onChangeFun,
  errors,
  touched,
}) => {
  const { setFieldError, setTouched, validateForm } = useFormikContext();
  const [sectionLoading, setSectionLoading] = useState<string | null>(null);
  const dispatch = useAppDispatch();
  useEffect(() => {
    dispatch(getBrandInfoAction());
    dispatch(getUserLocationAction());
  }, []);
  const LocationList = useAppSelector(
    (state) => state.getUserLocationReducer.userLocationList
  );
  const brandInfo = useAppSelector((state) => state.addBrandInfoReducer.res);
  const screenWidth = useScreenWidth();
  return (
    <>
      {/* Heading */}
      <div className="d-flex align-items-center justify-content-between mb-6 mt-3">
        <h3 className="card-title align-items-start flex-column m-0">
          <span className="card-label fw-bold fs-3 mb-1">Main Section</span>
        </h3>
      </div>

      {/* Title 1 */}
      <div className="row mb-6">
        <label className="col-lg-4 col-form-label fw-bold fs-6 required">
          Title
        </label>
        <div className="col-lg-8 fv-row">
          <Field
            type="text"
            name={`aboutTitle1`}
            className={`form-control form-control-lg form-control-solid input-focus-border-line ${
              touched["aboutTitle1"] &&
              errors["aboutTitle1"] &&
              "is-invalid inValidBorder"
            }`}
            placeholder={`Main Section Title`}
          />
          <div className="fv-plugins-message-container">
            <ErrorMessage
              name={`aboutTitle1`}
              component="div"
              className="fv-help-block"
            />
          </div>
        </div>
      </div>

      {/* Image 1 */}
      <div className="row mb-6">
        <div className="col-lg-4">
          <label className="col-form-label fw-bold fs-6 required me-2">
            Image{" "}
          </label>
          <span data-tooltip={"Upload image of size 500 x 400"}>
            <i className="fa-solid fa-circle-info" />
          </span>
        </div>

        <div className="col-lg-8">
          <InputImage
            name={`aboutImage1`}
            disabled={false}
            setFieldValue={setFieldValue}
            onChangeFun={onChangeFun}
            defaultValue={values.aboutImage1}
            acceptableFileType={".jpg, .jpeg"}
            onBlur={() => {
              setTouched({ ...touched, aboutImage1: false });
            }}
          />
          <div className="fv-plugins-message-container">
            <ErrorMessage
              name={`aboutImage1`}
              component="div"
              className="fv-help-block"
            />
          </div>
        </div>
      </div>

      {/* Description 1 */}
      <div className="row mb-6">
        <label className="col-lg-4 col-form-label fw-bold fs-6 required">
          Description{" "}
        </label>
        <div className="col-lg-8 fv-row">
          <div style={{ position: "relative" }}>
            <Field
              as="textarea"
              type="text"
              name={`aboutDesc1`}
              className={`form-control form-control-lg form-control-solid input-focus-border-line ${
                touched["aboutDesc1"] &&
                errors["aboutDesc1"] &&
                "is-invalid inValidBorder"
              }`}
              placeholder={`Click on AI button to generate description`}
              rows={5}
              style={{ resize: "none" }}
              onBlur={() => {
                setFieldValue(
                  "aboutPageDesc",
                  getNCharacters(values.aboutDesc1, 160)
                );
              }}
            />
            <Ai
              callback={(e: string, meta_keywords: string) => {
                if (e.length > 0) {
                  setFieldValue("aboutDesc1", e);
                  setFieldValue("aboutPageDesc", getNCharacters(e, 160));
                  setTouched({ aboutDesc1: false });
                }
                meta_keywords?.length > 0 &&
                  setFieldValue("aboutPageKeyword", meta_keywords);
              }}
              dataLossConfirm={!isEmpty(values.aboutDesc1)}
              style={{ bottom: 0, right: 0, position: "absolute" }}
              data={{
                context_key: "about",
                context: "About Us Page Content",
                // one_line_explain: brandInfo?.data?.siteOneLineDescription,
                // company_type: brandInfo?.data?.businessType + " based",
                // company_name: brandInfo?.data?.companyName,
                total_number_of_words: 500,
                // keywords: brandInfo?.data?.primary_keyword.join(", "),
                number_of_paragraphs: 4,
                number_of_hashtag: 0,
                // location: getCommaSeparatedString(LocationList.data, "name"),
                number_of_keywords: 5,
                // secondary_keywords:
                //   brandInfo?.data?.secondary_keyword.join(", "),
              }}
              field={[
                {
                  name: "extra_details",
                  type: "textarea",
                  placeholder: `Brand name Socialsparsh,\nFounded in 2023,\nOwned by Socialsparsh,\nCo-founder …`,
                  rows: 6,
                },
              ]}
              previewEdit={true}
            />
          </div>
          <div className="fv-plugins-message-container">
            <ErrorMessage
              name={`aboutDesc1`}
              component="div"
              className="fv-help-block"
            />
          </div>
        </div>
      </div>

      <div className="row border-top">
        <div className="col-lg-6  col-12">
          <div className=" pt-5 d-flex align-items-center justify-content-between mb-6">
            <h3 className="card-title align-items-start flex-column m-0">
              <span className="card-label fw-bold fs-3 mb-1">
                Sub Section 1
              </span>
            </h3>
          </div>
          {/* Title 2 */}
          <div className="mb-6">
            <label className="col-12 col-form-label fw-bold fs-6">
              {" "}
              Title{" "}
            </label>
            <div className="col-12 fv-row">
              <Field
                type="text"
                name={`aboutTitle2`}
                className="form-control form-control-lg form-control-solid input-focus-border-line"
                placeholder={` Title Ex. Our Vision`}
              />
              <div className="fv-plugins-message-container">
                <div className="fv-help-block">{errors.aboutTitle2}</div>
              </div>
            </div>
          </div>

          {/* Image 2 */}
          <div className=" mb-6">
            <label className="col-12 col-form-label fw-bold fs-6">
              Image{"    "}
              <span data-tooltip={"Upload image of size 500 x 400"}>
                <i className="fa-solid fa-circle-info" />
              </span>
            </label>

            <div className="col-12 ">
              <InputImage
                name={`aboutImage2`}
                disabled={false}
                setFieldValue={setFieldValue}
                onChangeFun={onChangeFun}
                defaultValue={values.aboutImage2}
                acceptableFileType={".jpg, .jpeg"}
              />
            </div>
          </div>

          {/* Description 2 */}
          <div className=" mb-6">
            <label className="col-12 col-form-label fw-bold fs-6">
              Description
            </label>
            <div className="col-12 fv-row" style={{ position: "relative" }}>
              <Field
                as="textarea"
                type="text"
                name={`aboutDesc2`}
                className="form-control form-control-lg form-control-solid input-focus-border-line"
                placeholder={`Click on AI button to generate description`}
                rows={4}
                style={{ resize: "none" }}
                // id={"aboutDesc2"}
              />
              <Ai
                // targetId="aboutDesc2"
                callback={(e: string, tags: string[]) =>
                  setFieldValue("aboutDesc2", e)
                }
                dataLossConfirm={!isEmpty(values.aboutDesc2)}
                style={{ bottom: 0, right: 0, position: "absolute" }}
                data={{
                  context_key: "aboutDesc2",
                  context:
                    "web page section content for " + values?.aboutTitle2,
                  // one_line_explain: brandInfo?.data?.siteOneLineDescription,
                  // company_type: brandInfo?.data?.businessType,
                  // company_name: brandInfo?.data?.companyName,
                  total_number_of_words: 150,
                  // keywords: brandInfo?.data?.primary_keyword.join(", "),
                  number_of_paragraphs: 1,
                  // location: getCommaSeparatedString(LocationList.data, "name"),
                  number_of_hashtag: 0,
                }}
                validateCallback={() =>
                  setFieldError("aboutTitle2", "Title is Required")
                }
                isValidationNeeded={values.aboutTitle2 === ""}
                isLoading={sectionLoading === "aboutDesc2"}
                field={[
                  {
                    name: "extra_details",
                    type: "textarea",
                    placeholder: `Add More Details about Section`,
                    rows: 6,
                  },
                ]}
                previewEdit={true}
              />
            </div>
          </div>
        </div>

        <div
          className={`col-lg-6 col-12 ${
            screenWidth < 992 ? "border-top" : ""
          } `}
        >
          <div className="pt-5 d-flex align-items-center justify-content-between mb-6">
            <h3 className="card-title align-items-start flex-column m-0">
              <span className="card-label fw-bold fs-3 mb-1">
                Sub Section 2
              </span>
            </h3>
          </div>
          {/* Title 3 */}
          <div className=" mb-6">
            <label className="col-12 col-form-label fw-bold fs-6">
              {" "}
              Title{" "}
            </label>
            <div className="col-12  fv-row">
              <Field
                type="text"
                name={`aboutTitle3`}
                className="form-control form-control-lg form-control-solid input-focus-border-line"
                placeholder={`Title Ex. Our Mission  `}
              />
              <div className="fv-plugins-message-container">
                <div className="fv-help-block">{errors.aboutTitle3}</div>
              </div>
            </div>
          </div>

          {/* Image 3 */}
          <div className=" mb-6">
            <label className="col-12 col-form-label fw-bold fs-6">
              Image{" "}
              <span data-tooltip={"Upload image of size 500 x 400"}>
                <i className="fa-solid fa-circle-info" />
              </span>
            </label>
            <div className="col-12">
              <InputImage
                name={`aboutImage3`}
                disabled={false}
                setFieldValue={setFieldValue}
                onChangeFun={onChangeFun}
                defaultValue={values.aboutImage3}
                acceptableFileType={".jpg, .jpeg"}
              />
            </div>
          </div>

          {/* Description 3 */}
          <div className=" mb-6">
            <label className="col-12 col-form-label fw-bold fs-6">
              {" "}
              Description{" "}
            </label>
            <div className="col-12 fv-row" style={{ position: "relative" }}>
              <Field
                as="textarea"
                type="text"
                name={`aboutDesc3`}
                className="form-control form-control-lg form-control-solid input-focus-border-line"
                placeholder={`Click on AI button to generate description`}
                rows={4}
                style={{ resize: "none" }}
                // id="aboutDesc3"
              />
              <Ai
                // targetId="aboutDesc3"
                callback={(e: string, tags: string[]) =>
                  setFieldValue("aboutDesc3", e)
                }
                dataLossConfirm={!isEmpty(values.aboutDesc3)}
                style={{ bottom: 0, right: 0, position: "absolute" }}
                data={{
                  context:
                    "web page section content for " + values?.aboutTitle3,
                  // one_line_explain: brandInfo?.data?.siteOneLineDescription,
                  // company_type: brandInfo?.data?.businessType,
                  // company_name: brandInfo?.data?.companyName,
                  total_number_of_words: 150,
                  // keywords: brandInfo?.data?.primary_keyword.join(", "),
                  number_of_paragraphs: 1,
                  number_of_hashtag: 0,
                  // location: getCommaSeparatedString(LocationList.data, "name"),
                }}
                validateCallback={() => {
                  setFieldError("aboutTitle3", "Title is Required");
                }}
                isValidationNeeded={values.aboutTitle3 === ""}
                field={[
                  {
                    name: "extra_details",
                    type: "textarea",
                    placeholder: `Add More Details about Section`,
                    rows: 6,
                  },
                ]}
                previewEdit={true}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Team */}
      <Team errors={errors} touched={touched} />

      {/* Testimonial */}
      <Testimonial errors={errors} touched={touched} />

      {/* Seo */}
      <SeoFields
        titleField="aboutPageTitle"
        descField="aboutPageDesc"
        keywordField="aboutPageKeyword"
        slugField="aboutPageSlug"
      />
    </>
  );
};

export default About;
