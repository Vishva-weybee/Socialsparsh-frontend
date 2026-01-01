import { lazy, useRef } from "react";
import { Formik, Form } from "formik";
import { CMS_USER_IMG } from "../../../../helpers/config";
import axios from "axios";
import { useEffect, useState } from "react";
import { connect } from "react-redux";
import {
  getDetailsAction,
  postDetailsAction,
} from "../../../../reducers/cmsReducers/websiteForm/websiteFormAction";
import BusinessDetails from "./BusinessDetails";
import { KTSVG } from "../../../../../_metronic/helpers";
import SocialMedia from "./SocialMedia";
import GeneralSettings from "./GeneralSettings";
import Contact from "./Contact";
import Footer from "./Footer/Footer";
import About from "./About/About";
import Home from "./Home/Home";
import Custom from "./Custom";
import {
  BACK,
  NEXT,
  PLEASE_WAIT,
  REPUBLISHING,
  SAVING,
  SPINNER,
  SUBMIT,
} from "../../../../helpers/GlobalConstants";
import { useNavigate, useParams } from "react-router-dom";
import {
  getNCharacters,
  scrollToTarget,
  useScreenWidth,
} from "../../../../helpers/helperFunction";
import { cmsRelativePath } from "../../../../helpers/relativePath";
import Loader from "../../common/Loader";
import { CMS_PUBLISH_WEBSITE } from "../../../../helpers/RoutesConstant";
import {
  aboutRequiredFields,
  allRequiredFields,
  busDetailRequiredFields,
  contactRequiredFields,
  footerRequiredFields,
  galleryRequiredFields,
  homeRequiredFields,
  webFormValidationSchema,
} from "@src/app/helpers/variables/web/webVariable";
import FixedHeader from "../../common/FixedHeader";
import HeaderLinks from "./HeaderLinks/HeaderLinks";
import HeaderLinkScreen from "./HeaderLinks";
import {
  getYourDomainAction,
  publishSiteAction,
} from "@src/app/reducers/cmsReducers/domainDetails/domainAction";

const Gallery = lazy(() => import("./Gallery"));
const ProductService = lazy(() => import("./ProductService/ProductService"));

export interface props {
  getDetails: Function;
  getLoading: boolean;
  getRes: any;
  getError: any;
  postDetails: Function;
  details: any;
  postLoading: boolean;
  onNextLoading: boolean;
  onSaveLoading: boolean;
  getYourDomain: Function;
  domainDetails: any;
  publishSite: Function;
  hosting: boolean;
}
const WebsiteForm: React.FC<props> = ({
  getDetails,
  postDetails,
  getRes,
  details,
  getLoading,
  postLoading,
  onSaveLoading,
  onNextLoading,
  getError,
  getYourDomain,
  domainDetails,
  hosting,
  publishSite,
}) => {
  const navigate = useNavigate();
  const screenWidth = useScreenWidth();
  const [currentStep, setCurrentStep] = useState(0);
  const [showForm, setShowForm] = useState(false);
  const [isFileUploaded, setIsFileUploaded] = useState(true);
  const params = useParams();
  const formRef = useRef<any>();

  function _renderStepContent(
    step: any,
    values: any,
    setFieldValue: any,
    onChangeFun: any,
    errors: any,
    touched: any
  ) {
    switch (step) {
      case 0:
        return (
          <BusinessDetails
            values={values}
            setFieldValue={setFieldValue}
            onChangeFun={onChangeFun}
            errors={errors}
            touched={touched}
          />
        );

      case 8:
        return (
          <SocialMedia
            values={values}
            setFieldValue={setFieldValue}
            onChangeFun={onChangeFun}
            errors={errors}
            touched={touched}
          />
        );

      case 9:
        return (
          <GeneralSettings
            values={values}
            setFieldValue={setFieldValue}
            onChangeFun={onChangeFun}
            errors={errors}
            touched={touched}
          />
        );

      case 2:
        return (
          <About
            values={values}
            setFieldValue={setFieldValue}
            onChangeFun={onChangeFun}
            errors={errors}
            touched={touched}
          />
        );

      case 6:
        return (
          <Contact
            values={values}
            setFieldValue={setFieldValue}
            onChangeFun={onChangeFun}
            errors={errors}
            touched={touched}
          />
        );

      case 3:
        return <ProductService />;

      case 4:
        return (
          <Gallery
            values={values}
            setFieldValue={setFieldValue}
            onChangeFun={onChangeFun}
            errors={errors}
            touched={touched}
          />
        );

      case 5:
        return <Custom />;

      case 7:
        return <Footer errors={errors} touched={touched} />;
      case 10:
        return <HeaderLinkScreen />;

      case 1:
        return (
          <Home
            values={values}
            setFieldValue={setFieldValue}
            onChangeFun={onChangeFun}
            errors={errors}
            touched={touched}
          />
        );

      default:
        return <div>Error</div>;
    }
  }

  const onChangeFun = async (event: any, name: any, setFieldValue: any) => {
    const formData = new FormData();
    formData.append("file", event.target.files[0]);
    setIsFileUploaded(false);
    try {
      const { data } = await axios.post(`${CMS_USER_IMG}?isWeb=true`, formData);
      await setFieldValue(name, data.data);
      setIsFileUploaded(true);
    } catch (err: any) {}
  };

  const updatedValues = (values: any) => {
    const isFilled =
      allRequiredFields.every((x: string, i: number) => values[x] !== "") &&
      getRes.product;
    const isHomeComplete = homeRequiredFields.every(
      (x: string) => values[x] !== ""
    );
    const isAboutComplete = aboutRequiredFields.every(
      (x: string) => values[x] !== ""
    );
    const isContactComplete = contactRequiredFields.every(
      (x: string) => values[x] !== ""
    );
    const isBusDetailComplete = busDetailRequiredFields.every(
      (x: string) => values[x] !== ""
    );
    const isGalleryComplete = galleryRequiredFields.every(
      (x: string) => values[x] !== ""
    );
    const isFooterComplete = footerRequiredFields.every(
      (x: string) => values[x] !== ""
    );

    return {
      ...values,
      allowPublish: isFilled,
      homeComplete: isHomeComplete,
      aboutComplete: isAboutComplete,
      contactComplete: isContactComplete,
      businessDetailComplete: isBusDetailComplete,
      galleryComplete: isGalleryComplete,
      footerComplete: isFooterComplete,
    };
  };

  const onSave = (values: any, errors: any) => {
    if (currentStep == 8 && (errors.whatsApp || errors.youTube)) {
    } else {
      postDetails(
        updatedValues(values),
        () => {
          if (screenWidth < 768) {
            setShowForm(false);
          }
          getYourDomain();
        },
        true
      );
    }
  };

  const onNext = (values: any, errors: any) => {
    if (currentStep == 8 && (errors.whatsApp || errors.youTube)) {
    } else {
      postDetails(
        updatedValues(values),
        () => {
          getYourDomain();
          if (currentStep !== formTabs.length - 1 && !getLoading) {
            setCurrentStep(currentStep + 1);
          } else if (getRes.allowPublish) {
            navigate(
              cmsRelativePath(
                `${CMS_PUBLISH_WEBSITE}/${getRes.defaultTemplate}`
              )
            );
          }
        },
        false
      );
    }
  };

  const onRepublish = () => {
    publishSite(
      domainDetails.templateId,
      () => {
        getYourDomain();
      },
      domainDetails.isUserDomain
    );
  };

  const formTabs = [
    "Business Detail",
    "Home",
    "About Us",
    `${
      details &&
      details?.brandInfo?.find((x: any) => x.brandField == "Business Type")
        .value
    }`,
    "Gallery",
    "Custom Pages",
    "Contact Us",
    "Footer",
    "Social Media",
    "General Settings",
    "Menu / Links",
  ];

  const isComplete = (name: any) => {
    switch (name) {
      case "Business Detail":
        return [
          getRes?.logo,
          getRes?.siteTitle,
          getRes?.keyLine,
          getRes?.favicon,
          getRes?.description,
          getRes?.email,
          getRes?.mobileNumber,
          getRes?.address1,
          getRes?.address2,
          getRes?.postalCode,
        ].every((value) => value !== "");

      case "Social Media":
        return [
          getRes?.youTube,
          getRes?.whatsApp,
          getRes?.instagram,
          getRes?.twitter,
          getRes?.linkedIn,
          getRes?.facebook,
        ].every((value) => value == "");

      case "General Settings":
        return [
          getRes?.color,
          getRes?.primaryFont,
          getRes?.secondaryFont,
          getRes?.facebookPixel,
          getRes?.googleAnalytics,
          getRes?.customCss,
          getRes?.customJs,
          getRes?.googleTranslatelanguage,
        ].every((value) => value == "");

      case "Footer":
        return [getRes?.copyright].every((value) => value !== "");

      case `${
        details?.brandInfo?.find((x: any) => x.brandField == "Business Type")
          .value
      }`:
        return getRes?.product;

      case "Gallery":
        return (
          [getRes?.galleryPageSlug, getRes?.galleryPageTitle].every(
            (value) => value !== ""
          ) && getRes?.gallery
        );

      case "Home":
        return [
          getRes?.homeTitle,
          getRes?.homeImage,
          getRes?.homePageSlug,
          getRes?.homePageTitle,
        ].every((value) => value !== "");

      case "About Us":
        return [
          getRes?.aboutPageSlug,
          getRes?.aboutPageTitle,
          getRes?.aboutTitle1,
          getRes?.aboutDesc1,
          getRes?.aboutImage1,
        ].every((value) => value !== "");

      case "Contact Us":
        return [getRes?.contactPageSlug, getRes?.contactPageTitle].every(
          (value) => value !== ""
        );

      case "Custom Pages":
        return getRes?.custom;

      case "Menu / Links":
        return true;
    }
  };

  const showRedBorder = (name: string) => {
    switch (name) {
      case "Business Detail":
        return getRes?.businessDetailComplete;
      case "Social Media":
        return true;
      case "General Settings":
        return true;
      case "Footer":
        return getRes?.footerComplete;
      case `${
        details?.brandInfo?.find((x: any) => x.brandField == "Business Type")
          .value
      }`:
        return getRes?.product;
      case "Gallery":
        return true;
      case "Home":
        return getRes?.homeComplete;
      case "About Us":
        return getRes?.aboutComplete;
      case "Contact Us":
        return getRes?.contactComplete;
      case "Custom Pages":
        return true;
      case "Menu / Links":
        return true;
    }
  };

  const getEmoji = (name: string, i: any, currentStep: any) => {
    const textColor = i === currentStep ? "text-white p-0" : "text-dark p-0";
    switch (name) {
      case "Business Detail":
        return getRes && isComplete(name) ? (
          <i className="fa-solid fa-check text-white fs-4 pe-0"></i>
        ) : (
          <KTSVG
            path="/media/icons/duotune/art/art002.svg"
            className={`svg-icon-muted m-0  ${textColor}`}
          />
        );

      case "Social Media":
        return getRes && isComplete(name) ? (
          <i className={`fa-solid fa-link ${textColor}`}></i>
        ) : (
          <i className="fa-solid fa-check text-white fs-4 pe-0"></i>
        );

      case "General Settings":
        return getRes && isComplete(name) ? (
          <i className={`fa-solid  fa-gear ${textColor}`}></i>
        ) : (
          <i className={`fa-solid fa-check text-white fs-4 pe-0 `}></i>
        );

      case "Footer":
        return getRes && isComplete(name) ? (
          <i className="fa-solid fa-check text-white fs-4 pe-0"></i>
        ) : (
          <i className={`fa-solid fa-pager ${textColor}`} />
        );

      case `${
        details?.brandInfo?.find((x: any) => x.brandField == "Business Type")
          .value
      }`:
        return getRes && isComplete(name) ? (
          <i className="fa-solid fa-check text-white fs-4 pe-0"></i>
        ) : (
          <i className={`fa-solid  fa-box ${textColor}`}></i>
        );

      case "Gallery":
        return getRes && isComplete(name) ? (
          <i className="fa-solid fa-check text-white fs-4 pe-0"></i>
        ) : (
          <i className={`fa-solid fa-images ${textColor}`}></i>
        );

      case "Home":
        return getRes && isComplete(name) ? (
          <i className="fa-solid fa-check text-white fs-4 pe-0"></i>
        ) : (
          <i className={`fa-solid fa-house ${textColor}`}></i>
        );

      case "About Us":
        return getRes && isComplete(name) ? (
          <i className="fa-solid fa-check text-white fs-4 pe-0"></i>
        ) : (
          <i className={`fa-solid fa-address-card m-0 ${textColor}`}></i>
        );

      case "Contact Us":
        return getRes && isComplete(name) ? (
          <i className="fa-solid fa-check text-white fs-4 pe-0"></i>
        ) : (
          <i className={`fa-solid fa-phone ${textColor}`}></i>
        );

      case "Custom Pages":
        return getRes && isComplete(name) ? (
          <i className="fa-solid fa-check text-white fs-4 pe-0"></i>
        ) : (
          <i className={`fa-solid fa-file-circle-plus ${textColor}`}></i>
        );
      case "Menu / Links":
        return getRes && isComplete(name) ? (
          <i className={`fa-solid fa-check text-white fs-4 pe-0`}></i>
        ) : (
          <i className={`fa-solid fa-link ${textColor}`}></i>
        );
    }
  };

  useEffect(() => {
    getDetails();
  }, [getDetails]);

  useEffect(() => {
    if (screenWidth > 768) {
      setShowForm(false);
    }
  }, [screenWidth]);

  const initialValues = (getRes: any) => {
    const mediaId = {
      ...getRes,
      defaultTemplate: Number(params.id),
      homePageDesc: getNCharacters(getRes.homePageDesc, 160),
    };
    return mediaId;
  };

  const scrollToTop = (elem: any) => {
    const headerOffset = 90;
    const elementPosition = elem.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

    window.scrollTo({
      top: offsetPosition,
      behavior: "smooth",
    });
  };

  return (
    <div className="template-container app-container container-xxl pt-3 pt-lg-0">
      <div className="details-form">
        {getRes && (
          <div className="tab-content" id="myTabContent" ref={formRef}>
            <div
              className={"tab-pane fade active show"}
              id="kt_tab_pane_1"
              role="tabpanel"
            >
              <div id="kt_account_profile_details" className="collapse show">
                <Formik
                  initialValues={getRes && initialValues(getRes)}
                  onSubmit={() => {}}
                  enableReinitialize
                  validationSchema={webFormValidationSchema}
                >
                  {({ values, setFieldValue, touched, errors }) => (
                    <Form>
                      <FixedHeader>
                        <div className="d-flex align-items-center justify-content-between w-100 pb-md-4 py-4 pt-md-0">
                          <div className="d-flex align-items-center justify-content-start">
                            {screenWidth < 768 && (
                              <div className={`back-btn pe-3`}>
                                <div
                                  title="Back"
                                  className={`btn btn-custom btn-icon-muted btn-active-light btn-active-color-primary rounded-circle p-0`}
                                  onClick={() => {
                                    if (showForm) {
                                      setShowForm(false);
                                    } else {
                                      navigate(-1);
                                    }
                                  }}
                                >
                                  <KTSVG
                                    path="/media/icons/duotune/arrows/arr063.svg"
                                    className=" svg-icon-2qx m-0"
                                  />
                                </div>
                              </div>
                            )}
                            <div className={"head4 py-md-4"}>
                              {screenWidth > 768 ? (
                                "Manage Content"
                              ) : showForm ? (
                                <>{formTabs[currentStep]}</>
                              ) : (
                                "Manage Content"
                              )}
                            </div>
                          </div>
                          {!showForm && domainDetails.isPublishPending && (
                            <div>
                              <button
                                className={`btn btn-primary ${
                                  screenWidth < 768 ? "btn-sm" : ""
                                } `}
                                type={"button"}
                                disabled={hosting}
                                onClick={onRepublish}
                              >
                                {hosting ? (
                                  <>
                                    {screenWidth < 575 ? SPINNER : REPUBLISHING}
                                  </>
                                ) : (
                                  "Republish"
                                )}
                              </button>
                            </div>
                          )}
                          {screenWidth < 768 && (
                            <>
                              {showForm && (
                                <button
                                  className="btn btn-sm btn-primary"
                                  type={"button"}
                                  disabled={onSaveLoading}
                                  onClick={() => onSave(values, errors)}
                                >
                                  {onSaveLoading ? SAVING : "Save"}
                                </button>
                              )}
                            </>
                          )}
                        </div>
                      </FixedHeader>
                      <div className={`cms-stepper-form-inner`}>
                        {!showForm && (
                          <div className={`cms-stepper-form-steps`}>
                            <div
                              className={`card rounded card-body form-stepper px-5 overflow-auto `}
                            >
                              {formTabs.map((tab: any, i: any) => {
                                return (
                                  <div
                                    key={i}
                                    id="kt_create_account_stepper"
                                    className={`stepper stepper-pills stepper-column d-flex justify-content-start gap-5`}
                                    onClick={() => {
                                      if (
                                        !errors.youTube &&
                                        !errors.whatsApp &&
                                        isFileUploaded
                                      ) {
                                        setCurrentStep(i);
                                        scrollToTop(formRef?.current);
                                        if (screenWidth < 768) {
                                          setShowForm(true);
                                        } else {
                                          onSave(values, errors);
                                        }
                                      }
                                    }}
                                  >
                                    <div
                                      className={`d-flex justify-content-${
                                        screenWidth < 768 ? "between" : "start"
                                      } flex-row-auto w-100 ${
                                        screenWidth > 768 ? "me-9" : ""
                                      }`}
                                    >
                                      <div className="stepper-nav">
                                        <div
                                          className={`stepper-item ${
                                            i == currentStep
                                              ? "current"
                                              : "pending"
                                          }`}
                                          data-kt-stepper-element="nav"
                                        >
                                          <div className="stepper-wrapper align-items-center">
                                            <div
                                              className={`stepper-icon w-40px h-40px btn
                                           ${
                                             showRedBorder(tab)
                                               ? ""
                                               : "border border-danger"
                                           }
                                           ${
                                             tab !== "Social Media" &&
                                             tab !== "General Settings" &&
                                             isComplete(tab) &&
                                             "bg-success"
                                           } 
                                           ${
                                             tab == "Social Media" &&
                                             !isComplete(tab) &&
                                             "bg-success"
                                           } 
                                           ${
                                             tab == "General Settings" &&
                                             !isComplete(tab) &&
                                             "bg-success"
                                           } 
                                           ${i == currentStep && "bg-primary"}`}
                                            >
                                              <span className="stepper-number d-flex justify-content-center align-items-center">
                                                {getEmoji(tab, i, currentStep)}
                                              </span>
                                            </div>
                                            <div className="stepper-label cursor-pointer">
                                              <h3 className="stepper-title p-0 m-0">
                                                {tab}
                                              </h3>
                                            </div>
                                          </div>

                                          <div
                                            className={`stepper-line h-25px ${
                                              i == formTabs.length - 1
                                                ? "d-none"
                                                : ""
                                            }`}
                                          ></div>
                                        </div>
                                      </div>
                                      {screenWidth < 768 && (
                                        <div className="mt-4">
                                          <i className="fa-solid fa-caret-right"></i>
                                        </div>
                                      )}
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        )}
                        {screenWidth > 768 ? (
                          <div
                            id="kt_account_profile_details"
                            className={
                              "card collapse show cms-stepper-form-main"
                            }
                          >
                            {getLoading ? (
                              <Loader fullScreen />
                            ) : (
                              <>
                                <div className="accordian">
                                  <div
                                    id="kt_app_content"
                                    className="flex-column-fluid"
                                  >
                                    <div id="kt_app_content_container">
                                      <div
                                        className="stepper stepper-pills stepper-column d-flex justify-content-start gap-5"
                                        id="kt_create_account_stepper"
                                      >
                                        <div className="w-100 form-component-parent a form-fields card-body border-top p-0">
                                          <div className="">
                                            <div className="p-xl-5 p-3">
                                              {_renderStepContent(
                                                currentStep,
                                                values,
                                                setFieldValue,
                                                onChangeFun,
                                                errors,
                                                touched
                                              )}
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                                {!isFileUploaded && (
                                  <div className="position-absolute top-50 translate-middle start-50">
                                    <Loader />
                                  </div>
                                )}
                              </>
                            )}
                            <div
                              className={`card rounded-top-0 border-secondary border-top save-btns-warpper px-5 py-3`}
                              style={{ zIndex: 9 }}
                            >
                              <div className={`save-btn  save-btn-common`}>
                                <button
                                  className="btn btn-primary"
                                  type="button"
                                  disabled={onSaveLoading || !isFileUploaded}
                                  onClick={() => onSave(values, errors)}
                                >
                                  {onSaveLoading ? <>{PLEASE_WAIT}</> : "Save"}
                                </button>

                                <div className="d-flex gap-5">
                                  {currentStep != 0 && (
                                    <button
                                      className="btn btn-light btn-active-light-primary"
                                      type={"button"}
                                      onClick={() => {
                                        if (
                                          currentStep == 8 && (errors.whatsApp || errors.youTube)
                                        ) {
                                        } else {
                                          setCurrentStep(currentStep - 1);
                                        }
                                      }}
                                    >
                                      {BACK}
                                    </button>
                                  )}
                                  {
                                    <button
                                      className="btn btn-primary"
                                      type={"button"}
                                      disabled={
                                        onNextLoading || !isFileUploaded
                                      }
                                      // onClick={() => {
                                      //   if (
                                      //     currentStep !=
                                      //     formTabs.length - 1
                                      //   ) {
                                      //     onNext(values, errors);
                                      //   } else if (getRes.allowPublish) {
                                      //     navigate(
                                      //       cmsRelativePath(
                                      //         `${CMS_PUBLISH_WEBSITE}/${getRes.defaultTemplate}`
                                      //       )
                                      //     );
                                      //   }
                                      // }}

                                      onClick={() => {
                                        onNext(values, errors);
                                      }}
                                    >
                                      {onNextLoading
                                        ? PLEASE_WAIT
                                        : currentStep != formTabs.length - 1
                                        ? NEXT
                                        : SUBMIT}
                                    </button>
                                  }
                                </div>
                              </div>
                            </div>
                          </div>
                        ) : (
                          <>
                            {showForm && (
                              <div
                                id="kt_account_profile_details"
                                className={
                                  "card collapse show cms-stepper-form-main "
                                }
                              >
                                <div className="accordian1">
                                  <div
                                    id="kt_app_content"
                                    className="flex-column-fluid"
                                  >
                                    <div id="kt_app_content_container">
                                      <div
                                        className="stepper stepper-pills stepper-column d-flex justify-content-start gap-5"
                                        id="kt_create_account_stepper"
                                      >
                                        <div className="w-100 form-component-parent a form-fields card-body border-top p-0">
                                          <div className="">
                                            <div className="p-xl-5 p-3">
                                              {_renderStepContent(
                                                currentStep,
                                                values,
                                                setFieldValue,
                                                onChangeFun,
                                                errors,
                                                touched
                                              )}
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            )}
                          </>
                        )}
                      </div>
                    </Form>
                  )}
                </Formik>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const mapStateToProps = (state: any) => {
  return {
    getRes: state.getDetailsReducer.data,
    getLoading: state.getDetailsReducer.loadingGet,
    postLoading: state.getDetailsReducer.loadingPost,
    getError: state.getDetailsReducer.error,

    details: state.loginDetailsReducer.data,
    onSaveLoading: state.getDetailsReducer.onSave,
    onNextLoading: state.getDetailsReducer.onNext,

    domainDetails: state.getYourDomainReducer.domainDetails,
    hosting: state.hostWebsiteReducer.loadingOur,
  };
};

const mapDispatchToProps = (dispatch: any) => {
  return {
    postDetails: (data: any, callback: Function, onSave: boolean) =>
      dispatch(postDetailsAction(data, callback, onSave)),
    getDetails: () => dispatch(getDetailsAction()),
    getYourDomain: () => dispatch(getYourDomainAction()),
    publishSite: (templateId: any, callback: Function, isYourDomain: boolean) =>
      dispatch(publishSiteAction(templateId, callback, isYourDomain)),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(WebsiteForm);
