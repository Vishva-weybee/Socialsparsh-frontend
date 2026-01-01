import {
  getCorrectSocialIconImg,
  platformModal,
  socialChannels,
} from "../helper";
import {
  ErrorMessage,
  Field,
  FieldArray,
  FormikErrors,
  FormikHelpers,
  FormikState,
  FormikTouched,
  FormikValues,
  useFormikContext,
} from "formik";
import Select from "react-select";
import { getSocialIconSvg } from "../icons";
import { KTSVG } from "@src/_metronic/helpers";
import React from "react";
import { scrollToIframeElem } from "../cardVariables";

const SocialInformation = () => {
  const {
    errors,
    touched,
    values,
    setFieldValue,
  }: FormikState<FormikValues> & FormikHelpers<FormikValues> =
    useFormikContext();

  const socialIconTheme = [
    { label: "Icons", value: 1 },
    { label: "Buttons", value: 2 },
  ];

  const socialIconsStyle = [
    { label: "Orginal", value: 1 },
    { label: "Theme Color Outline", value: 2 },
    { label: "Theme Color Filled", value: 3 },
  ];

  return (
    <>
      <div className="row">
        <div className="col-md-6 fv-row mb-5">
          <label htmlFor="fonts" className=" fs-6 fw-bold mb-2">
            Select Theme
          </label>

          <div>
            <Select
              defaultValue={{
                label: socialIconTheme.filter(
                  (x: any) => x.value === values.socialIconTheme
                )[0]?.label,
                value: values.socialIconTheme,
              }}
              onChange={async (selected: any) => {
                await setFieldValue("socialIconTheme", selected.value);
                setTimeout(() => {
                  scrollToIframeElem("2");
                }, 100);
              }}
              options={socialIconTheme}
            />
          </div>
        </div>
        <div className="col-md-6 fv-row mb-5">
          <label htmlFor="secondaryFont" className=" fs-6 fw-bold mb-2">
            Select Style
          </label>

          <div>
            <Select
              options={socialIconsStyle}
              defaultValue={{
                label: socialIconsStyle.filter(
                  (x: any) => x.value == values?.socialIconsStyle
                )[0]?.label,
                value: values.socialIconsStyle,
              }}
              onChange={async (selected: any) => {
                await setFieldValue("socialIconsStyle", selected.value);
                setTimeout(() => {
                  scrollToIframeElem("2");
                }, 100);
              }}
            />
          </div>
        </div>
      </div>

      <FieldArray
        name="socialMediaLinks"
        render={(arrayHelpers) => (
          <div>
            {values?.socialMediaLinks?.map(
              (platform: platformModal, index: any) => {
                return (
                  <div className="mb-3" key={index}>
                    <div className="d-flex gap-1">
                      <div className="d-flex align-items-center">
                        {values.socialIconsStyle == 1 ? (
                          <img
                            src={`${getCorrectSocialIconImg(platform?.type)}`}
                            className="h-30px me-2"
                          />
                        ) : (
                          getSocialIconSvg(
                            platform.type,
                            values.socialIconsStyle,
                            values.colorCode
                          )
                        )}
                      </div>

                      <div className="w-100">
                        <Field
                          type="text"
                          className={`form-control form-control-solid ${
                            touched.socialMediaLinks &&
                            (
                              (
                                touched.socialMediaLinks as FormikTouched<FormikValues>
                              )[index] as FormikTouched<FormikValues>
                            )?.link &&
                            errors.socialMediaLinks &&
                            (
                              (
                                errors.socialMediaLinks as FormikErrors<FormikValues>
                              )[index] as FormikErrors<FormikValues>
                            )?.link &&
                            "is-invalid inValidBorder"
                          }`}
                          name={`socialMediaLinks[${index}].link`}
                          placeholder={`${platform.placeholder}`}
                          onFocus={() => scrollToIframeElem("2")}
                        />

                        <div className="fv-plugins-message-container">
                          <ErrorMessage
                            name={`facebook`}
                            component="div"
                            className="fv-help-block"
                          />
                        </div>
                      </div>

                      <div className="d-flex align-items-center">
                        <button
                          className="rounded-circle btn btn-sm m-1 p-0 px-1 btn-icon btn-color-gray-400 btn-active-icon-danger"
                          onClick={async () => {
                            await arrayHelpers.remove(index);
                            setTimeout(() => {
                              scrollToIframeElem("2");
                            }, 100);
                          }}
                          type="button"
                        >
                          <KTSVG
                            path="/media/icons/duotune/general/gen040.svg"
                            className="svg-icon-muted svg-icon-2hx"
                          />
                        </button>
                      </div>
                    </div>
                    <div className="fv-plugins-message-container">
                      <ErrorMessage
                        name={`socialMediaLinks[${index}].link`}
                        component="div"
                        className="fv-help-block"
                      />
                    </div>
                  </div>
                );
              }
            )}
            <div className="d-flex mt-6 gap-5 flex-wrap">
              {socialChannels.map((channel: any, index: any) => {
                const isPlatformAdded = values?.socialMediaLinks?.findIndex(
                  (x: any) => x.type == channel.id
                );
                return (
                  <React.Fragment key={index}>
                    {isPlatformAdded != -1 ? (
                      <></>
                    ) : (
                      <div
                        onClick={async () => {
                          await arrayHelpers.push({
                            type: channel.id,
                            link: "",
                            placeholder: channel.placeholder,
                          });

                          setTimeout(() => {
                            scrollToIframeElem("2");
                          }, 100);
                        }}
                        key={index}
                      >
                        {values.socialIconsStyle == 1 ? (
                          <img
                            src={channel.image}
                            className="h-30px cursor-pointer pSocialMedia"
                          />
                        ) : (
                          getSocialIconSvg(
                            channel.id,
                            values.socialIconsStyle,
                            values.colorCode
                          )
                        )}
                      </div>
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </div>
        )}
      />
    </>
  );
};
export default SocialInformation;
