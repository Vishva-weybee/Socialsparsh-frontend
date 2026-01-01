import { KTSVG } from "@src/_metronic/helpers";
import { CMS_USER_IMG } from "@src/app/helpers/config";
import axios from "axios";
import {
  ErrorMessage,
  Field,
  FieldArray,
  FormikHelpers,
  FormikState,
  FormikValues,
  useFormikContext,
} from "formik";
import { scrollToIframeElem } from "../cardVariables";
import defaultImage from "@assets/images/blank-image.svg";
import { useState } from "react";
import { log } from "console";

interface prop {
  customSection: {
    id: number;
    title: string;
    description: string;
    images: { id: number; img: string; customSectionId: number }[];
    viewType: number;
    ref: string;
  };
  i: number;
}

const CustomSection = ({ customSection, i }: prop) => {
  const {
    values,
    setFieldValue,
  }: FormikState<FormikValues> & FormikHelpers<FormikValues> =
    useFormikContext();

  const onChangeFun = async (files: any, i: number, position: number) => {
    if (files.length > 0) {
      Object.values(files).forEach(async (file: any, index: number) => {
        const formData = new FormData();
        formData.append("file", file);
        setFieldValue(`customSection.${i}.images.${position + index}`, {
          id: 0,
          img: defaultImage,
        });
        try {
          const { data } = await axios.post(`${CMS_USER_IMG}?isWeb=false&isCard=true`, formData);
          await setFieldValue(`customSection.${i}.images.${position + index}`, {
            id: 0,
            img: data.data,
          });
        } catch (err: any) {}
      });
    }
  };

  return (
    <div>
      <FieldArray
        name={`customSection`}
        render={({ remove, push }) => (
          <>
            {customSection && (
              <div className="" id={`custom-section-${i}`}>
                <div className="position-relative p-3 rounded">
                  <div className="row mb-5">
                    <label
                      className="col-lg-4 col-form-label fw-bold fs-6"
                      htmlFor={`customSection.${i}.title`}
                    >
                      Title
                    </label>
                    <div className="col-lg-8 fv-row">
                      <Field
                        type="text"
                        name={`customSection.${i}.title`}
                        className={`form-control form-control-lg form-control-solid input-focus-border-line`}
                        placeholder={`Title`}
                        onFocus={() => scrollToIframeElem(customSection.ref)}
                        onBlur={() => {}}
                      />
                    </div>
                  </div>
                  <div className="row mb-5">
                    <label
                      className="col-lg-4 col-form-label fw-bold fs-6"
                      htmlFor={`customSection.${i}.description`}
                    >
                      Description
                    </label>
                    <div className="col-lg-8 fv-row">
                      <Field
                        as="textarea"
                        type="text"
                        name={`customSection.${i}.description`}
                        className={`form-control form-control-lg form-control-solid input-focus-border-line`}
                        placeholder={`Description`}
                        onFocus={() => scrollToIframeElem(customSection.ref)}
                        onBlur={() => {}}
                      />
                    </div>
                  </div>
                  <div className="row mb-5">
                    <label
                      className="col-lg-4 col-form-label fw-bold fs-6"
                      htmlFor={`customSection.${i}.images`}
                    >
                      Image
                    </label>
                    <div className="col-lg-8 fv-row">
                      <input
                        hidden
                        multiple
                        type="file"
                        onChange={(e: any) => {
                          onChangeFun(
                            e.target.files,
                            i,
                            values.customSection[i].images.length
                          );
                        }}
                        id={`section-${i}`}
                        accept="image/*"
                      />

                      <label
                        htmlFor={`section-${i}`}
                        className="btn btn-light-twitter btn-active-light-primary"
                        onClick={() => scrollToIframeElem(customSection.ref)}
                      >
                        <i className="fas fa-upload" />
                        Upload Multiple Images
                      </label>
                    </div>
                  </div>
                  <div className="row">
                    <div className="col-md-4 fv-row mb-5">
                      <label className=" fs-6 fw-bold mb-2">View Type</label>
                    </div>
                    <div className="col-md-8 d-flex gap-8">
                      <div
                        className={`card w-100px border justify-content-center gap-1 align-items-center px-8 py-3 ${
                          customSection?.viewType == 1 ? "border-primary" : ""
                        }`}
                        onClick={async () => {
                          await setFieldValue(`customSection.${i}.viewType`, 1);
                          setTimeout(() => {
                            scrollToIframeElem(customSection.ref);
                          }, 100);
                        }}
                      >
                        <span className="h-8px w-40px bg-secondary"></span>
                        <span className="h-8px w-40px bg-secondary"></span>
                        <span className="h-8px w-40px bg-secondary"></span>
                      </div>

                      <div
                        className={`card w-100px border px-8 py-3 ${
                          customSection?.viewType == 2 ? "border-primary" : ""
                        }`}
                        onClick={async () => {
                          await setFieldValue(`customSection.${i}.viewType`, 2);

                          setTimeout(() => {
                            scrollToIframeElem(customSection.ref);
                          }, 100);
                        }}
                      >
                        <div>
                          <div className="d-flex justify-content-center gap-1 align-items-center mb-1">
                            <div className="h-20px w-15px bg-secondary"></div>
                            <div className="h-20px w-15px bg-secondary"></div>
                          </div>
                          <div className="d-flex  justify-content-center gap-1  align-items-center">
                            <div className="h-10px w-15px bg-secondary"></div>
                            <div className="h-10px w-15px bg-secondary"></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  {customSection.images?.length > 0 && (
                    <div className="d-flex flex-wrap gap-5">
                      {customSection.images?.map((img: any, index: number) => {
                        return (
                          <div
                            className="mt-3 position-relative border"
                            key={index}
                          >
                            <button
                              type="button"
                              className={`btn btn-icon btn-sm btn-color-gray-400 btn-active-icon-danger position-absolute d-block`}
                              style={{ top: "-15px", right: "-15px" }}
                              onClick={() => {
                                const index = customSection.images.indexOf(img);

                                if (index > -1) {
                                  const arr = values.customSection[i].images;
                                  // only splice array when item is found
                                  arr.splice(index, 1); // 2nd parameter means remove one item only
                                  setFieldValue(
                                    `customSection.${i}.images`,
                                    arr
                                  );
                                }
                              }}
                              onFocus={() => {
                                if (values?.customSection?.length > 0) {
                                  scrollToIframeElem(customSection.ref);
                                }
                              }}
                            >
                              <KTSVG
                                path="/media/icons/duotune/general/gen040.svg"
                                className="svg-icon-muted svg-icon-1  "
                              />
                            </button>
                            <img
                              src={img?.img || defaultImage}
                              width={90}
                              height={90}
                              className="object-fit-contain"
                            />
                          </div>
                        );
                      })}
                    </div>
                  )}
                  <div className="fv-plugins-message-container">
                    <ErrorMessage
                      name={`customSection.${i}`}
                      component="div"
                      className="fv-help-block"
                    />
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      />
    </div>
  );
};

export default CustomSection;
