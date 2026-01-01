import { Suspense, lazy, useEffect } from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import * as Yup from "yup";
import Step1 from "./Step1";
import Step3 from "./Step3";
import Step4 from "./Step4";
import {
  getUserSelectedLocation,
  useScreenWidth,
} from "../../../helpers/helperFunction";
import { Form, Formik } from "formik";
import { BACK, NEXT, PLEASE_WAIT } from "../../../helpers/GlobalConstants";
import { HOME_PAGE } from "../../../helpers/RoutesConstant";
import { useAuth } from "../../auth";
import Loader from "../../commomComponent/common/Loader";
import {
  addBrandInfoAction,
  addBusinessCatAction,
  addLocationAction,
  getBrandInfoAction,
  getUserLocationAction,
} from "@src/app/reducers/onBoardingReducers/onboardingAction";
import { loginDetails } from "@src/app/reducers/authReducer/Login/loginAction";
import { connect } from "react-redux";
import { getBusinessCatAction } from "@src/app/reducers/cmsReducers/websiteForm/websiteFormAction";
import { stepDesc } from "@src/app/helpers/variables/onboarding/onboardingVariables";
import PolicyModal from "../../PrivacyPolicies/PolicyModal";
import usePolicyModal from "../../PrivacyPolicies/usePolicyModal";
const Step2 = lazy(() => import("./Step2"));

export interface Props {
  addBrandInfo: Function;
  postBusinessCat: Function;
  postLocation: Function;
  getLoginDetails: Function;
  getBrandInfo: Function;
  getBusinessCat: Function;
  getUserLocation: Function;
  postBrandInforRes: any;
  postLocationRes: any;
  postBusCatRes: any;
  businessCat: any;
  locationList: any;
  loadingCat: boolean;
  loadingUserLoc: boolean;
  id?: string;
}

const OnBoardingNew = ({
  addBrandInfo,
  postBusinessCat,
  postBusCatRes,
  postLocation,
  getUserLocation,
  postLocationRes,
  postBrandInforRes,
  id,
  getLoginDetails,
  getBrandInfo,
  businessCat,
  getBusinessCat,
  locationList,
  loadingCat,
  loadingUserLoc,
}: Props) => {
  const screenWidth = useScreenWidth();
  const navigate = useNavigate();
  const [product, setProduct] = useState("Business Category");
  const { currentUser, logout } = useAuth();

  const [currentStep, setCurrentStep]: any = useState(null);
  const [disableInput, setDisableInput] = useState(false);
  const { activePolicy, openPolicyModal, closePolicyModal, policyTitle, PolicyComponent } = usePolicyModal();
  const array = [];
  const steps = [
    "Company Details",
    product || "Business Category",
    "Business Details",
    "Social Accounts",
  ];

  if (locationList?.data) {
    array.push(
      ...locationList?.data?.countries,
      ...locationList?.data?.cities,
      ...locationList?.data.states
    );
  }

  function _renderStepContent(
    step: any,
    setFieldValue: any,
    values: any,
    touched: any,
    errors: any,
    setErrors: any
  ) {
    switch (step) {
      case 0:
        return (
          <Step1
            values={values}
            touched={touched}
            errors={errors}
            setFieldValue={setFieldValue}
            disableInput={disableInput}
          />
        );
      case 1:
        return (
          <Step3
            touched={touched}
            values={values}
            errors={errors}
            setFieldValue={setFieldValue}
          />
        );
      case 2:
        return (
          <Step4
            setFieldValue={setFieldValue}
            values={values}
            setErrors={setErrors}
          />
        );
      case 3:
        return (
          <Suspense fallback={<Loader fullScreen />}>
            <Step2 />
          </Suspense>
        );
      default:
        return <Loader fullScreen />;
    }
  }

  const handlePrev = () => {
    setCurrentStep(currentStep == 0 ? currentStep : currentStep - 1);
    if (currentStep - 1 == 0) {
    } else if (currentStep - 1 == 1) {
    } else if (currentStep - 1 == 2) {
    }
  };

  const initialValues = {
    proArr: businessCat?.data?.length
      ? businessCat?.data
      : [
          {
            isParentCategory: false,
            categoryName: "",
            products: [
              {
                productName: "",
                productPageTitle: "",
                productPageSlug: "",
              },
            ],
          },
        ],
    brandInfo: postBrandInforRes.res.data
      ? {
          ...postBrandInforRes.res?.data,
          keywords: [],
          pKeywords: [],
          sKeywords: [],
          other: "",
        }
      : {
          id: 0,
          address1: "",
          address2: "",
          address3: "",
          aiDesription: "",
          businessType: "",
          companyLogo: "",
          companyName: "",
          email: "",
          mobileNumber: "",
          primary_keyword: [],
          secondary_keyword: [],
          siteOneLineDescription: "",
          website: "",
          other: "",
          companyLogoImage: "",
          companyAddress: "",
          keywords: [],
          pKeywords: [],
          sKeywords: [],
          isSkipped: false,
        },
    location: locationList.data
      ? array.map((x: any) => {
          return { ...x, label: x.name, value: x.name };
        })
      : [],
  };

  const onBoardValidationSchema: any = [
    // Step 0
    Yup.object().shape({
      brandInfo: Yup.object().shape({
        companyName: Yup.string().trim().required("Company Name is required"),
        email: Yup.string()
          .trim()
          .required("Email is required")
          .test("validateEmail", "Invalid email address", function (value) {
            const emailRegex =
              /^(([^<>()[\]\.,;:\s@\"]+(\.[^<>()[\]\.,;:\s@\"]+)*)|(\".+\"))@(([^<>()[\]\.,;:\s@\"]+\.)+[^<>()[\]\.,;:\s@\"]{2,})$/i;
            return emailRegex.test(value);
          }),
        mobileNumber: Yup.string()
          .trim()
          .required("Public Mobile Number is required"),
        companyLogo: Yup.string().trim().required("Company Logo is required"),
        businessType: Yup.string().trim().required("Business Type is required"),
        address1: Yup.string().trim().required("Address Line 1 is required"),
        address2: Yup.string().trim().required("Address Line 2 is required"),
        address3: Yup.string()
          .trim()
          .required("City, State, Pincode is required"),
      }),
    }),

    // Step 1
    Yup.object().shape({
      proArr: Yup.array().of(
        Yup.object().shape({
          categoryName: Yup.string()
            .trim()
            .required("Business Category Name is required"),
          products: Yup.array().of(
            Yup.object().shape({
              productName: Yup.string()
                .trim()
                .required(`${product} Name is required`),
            })
          ),
        })
      ),
    }),

    // Step 2
    Yup.object().shape({
      brandInfo: Yup.object().shape({
        siteOneLineDescription: Yup.string()
          .trim()
          .max(250, "You can enter only 250 characters")
          .required("One line description is required"),
        aiDesription: Yup.string()
          .trim()
          .required("Business Description is required"),

        secondary_keyword: Yup.array().test({
          name: "required-without-sKeywords",
          test: function (value) {
            const keywordLength = this.parent.sKeywords?.length;
            return value?.length || keywordLength;
          },
          message: "At least one keyword is required",
        }),
        sKeywords: Yup.array().test({
          name: "required-without-secondary_keyword",
          test: function (value: any) {
            const keywordLength = this.parent.secondary_keyword?.length;
            return value?.length || keywordLength;
          },
          message: "At least one keyword is required",
        }),
        primary_keyword: Yup.array().test({
          name: "required-without-pKeywords",
          test: function (value: any) {
            const keywordLength = this.parent.pKeywords?.length;
            return value?.length || keywordLength;
          },
          message: "At least one keyword is required",
        }),
        pKeywords: Yup.array().test({
          name: "required-without-primary_keyword",
          test: function (value: any) {
            const keywordLength = this.parent.primary_keyword?.length;
            return value?.length || keywordLength;
          },
          message: "At least one keyword is required",
        }),
      }),

      location: Yup.array()
        .min(1, "Please select at least one location")
        .required(),
    }),

    // Step3
    Yup.object().shape({}),
  ];

  const onSubmit = async (values: any, setTouched: any) => {
    if (currentStep === 0) {
      // Step 1
      setProduct(values?.brandInfo?.businessType);
      const updateValues = {
        ...values?.brandInfo,
        secondary_keyword: [
          ...values?.brandInfo?.secondary_keyword,
          ...values?.brandInfo?.sKeywords,
        ],
        primary_keyword: [
          ...values?.brandInfo?.primary_keyword,
          ...values?.brandInfo?.pKeywords,
        ],
        companyLogo: values?.brandInfo?.companyLogo.replace(
          "data:image/png;base64,",
          ""
        ),
      };
      values.brandInfo.isSkipped
          ? await addBrandInfo(updateValues, async() => {navigate(HOME_PAGE); await getLoginDetails();}) // Navigate to HOME_PAGE
          : await addBrandInfo(updateValues, () => setCurrentStep(1), id); // Move to the next step
    } else if (currentStep === 1) {
      // Step 2
      await postBusinessCat(values.proArr, () => {
        setCurrentStep(currentStep + 1);
      });
    } else if (currentStep === 2) {
      // Step 3
      // Add Location
      setDisableInput(true);
      await postLocation(getUserSelectedLocation(values), () => {});

      // Add business details
      const updateValues = {
        ...values?.brandInfo,
        secondary_keyword: [
          ...values?.brandInfo?.secondary_keyword,
          ...values?.brandInfo?.sKeywords,
        ],
        primary_keyword: [
          ...values?.brandInfo?.primary_keyword,
          ...values?.brandInfo?.pKeywords,
        ],
        companyLogo: values?.brandInfo?.companyLogo.replace(
          "data:image/png;base64,",
          ""
        ),
      };
      await addBrandInfo(
        updateValues,
        () => {
          setCurrentStep(currentStep + 1);
        },
        id,
        false
      );
      setDisableInput(false);
    } else if (currentStep === 3) {
      // Step 4
      navigate(HOME_PAGE);
      await getLoginDetails();
    }
    // if (currentStep !== 3) {
    //   setCurrentStep(currentStep + 1);
    // }
  };

  useEffect(() => {
    getBrandInfo();
    getBusinessCat();
    getUserLocation();
  }, []);

  useEffect(() => {
    if (postBrandInforRes?.res?.data?.businessType != null) {
      setProduct(postBrandInforRes?.res?.data?.businessType);
    }
  }, [postBrandInforRes?.res?.data]);

  const {
    businessType,
    address1,
    address2,
    address3,
    mobileNumber,
    email,
    companyName,
    companyLogo,
  } = postBrandInforRes?.res?.data ?? {};

  const isStepOneCompleted = () => {
    if (
      postBrandInforRes.res?.data?.id == 0 ||
      postBrandInforRes.res?.data?.id == undefined
    ) {
      return false;
    } else if (
      companyLogo &&
      companyName &&
      email &&
      mobileNumber &&
      address3 &&
      address1 &&
      address2 &&
      businessType
    ) {
      return true;
    } else {
      return false;
    }
  };

  useEffect(() => {
    if(postBrandInforRes?.res?.data?.isSkipped == true){
      navigate(HOME_PAGE);
    }
    if (!isStepOneCompleted()) {
      setCurrentStep(0);
    } else if (businessCat?.data?.length == 0) {
      setCurrentStep(1);
    } else if (
      postBrandInforRes.res?.data?.aiDesription == null ||
      postBrandInforRes.res?.data?.aiDesription == ""
    ) {
      setCurrentStep(2);
    }
  }, [postBrandInforRes?.res?.data, businessCat?.data]);

  return (
    <>
      {postBrandInforRes.getLoading || loadingCat || loadingUserLoc ? (
        <Loader fullScreen />
      ) : (
        <div
          className="d-flex flex-column flex-lg-row flex-column-fluid stepper stepper-pills stepper-column stepper-multistep min-h-100 overflow-auto bg-white"
          id="kt_create_account_stepper"
        >
          <div className="d-flex flex-column flex-lg-row-auto w-lg-350px w-xl-500px">
            <div
              className="d-flex flex-column position-lg-fixed top-0 bottom-0 w-lg-350px w-xl-500px scroll-y bgi-size-cover bgi-position-center  "
              style={{ backgroundColor: "#222" }}
            >
              <div className="d-flex flex-center  my-10">
                <img
                  alt="Logo"
                  src="/media/logo/logo white.png"
                  className="h-100px"
                />
              </div>

              <div className="d-flex flex-row-fluid justify-content-center px-10 pb-10">
                <div className="d-flex justify-content-center flex-column">
                  {screenWidth > 992 ? (
                    <>
                      {steps.map((step: any, i: any) => {
                        return (
                          <div
                            className={`stepper-item ${
                              i == currentStep ? "current" : ""
                            }`}
                            key={i}
                          >
                            <div className="stepper-wrapper">
                              <div
                                className={`stepper-icon ${
                                  i == currentStep ? "bg-info" : ""
                                }  rounded-3`}
                              >
                                {i < currentStep ? (
                                  <i className="fa-solid fa-check text-white fs-4"></i>
                                ) : (
                                  <span className="stepper-number">
                                    {i + 1}
                                  </span>
                                )}
                              </div>

                              <div className="stepper-label">
                                <h3 className="stepper-title fs-2">
                                  {steps[i]}
                                </h3>
                                <div className="stepper-desc fw-normal">
                                  {stepDesc[i]}
                                </div>
                              </div>
                            </div>
                            {i != steps.length - 1 && (
                              <div className="stepper-line h-40px"></div>
                            )}
                          </div>
                        );
                      })}
                    </>
                  ) : (
                    <div className={`stepper-item current`}>
                      <div className="stepper-wrapper">
                        <div className="stepper-icon bg-info  rounded-3">
                          <span className="stepper-number">{`${
                            currentStep + 1
                          } / 4`}</span>
                        </div>

                        <div className="stepper-label ">
                          <h3 className="stepper-title fs-2 ">
                            {steps[currentStep]}
                          </h3>
                          <div className="stepper-desc fw-normal">
                            {stepDesc[currentStep]}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {screenWidth > 992 && (
                <div className="d-flex flex-center flex-wrap py-5">
                  <div className="d-flex fw-normal justify-content-between  gap-4">
                    <span
                      className="text-info cursor-pointer"
                      onClick={() =>
                        openPolicyModal("terms")
                      }
                    >
                      Terms and Conditions
                    </span>
                    <span
                      className="text-info cursor-pointer"
                      onClick={() =>
                        openPolicyModal("privacy")
                      }
                    >
                      Privacy Policy
                    </span>
                    <span
                      className="text-info cursor-pointer"
                      onClick={() =>
                        openPolicyModal("childSafety")
                      }
                    >
                      Child Safety Policy
                    </span>

                    <a
                      onClick={() => {
                        logout();
                        navigate("/auth/login");
                      }}
                      className="text-info cursor-pointer"
                    >
                      Sign Out
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>

          {screenWidth < 575 && (
            <div className="progress h-4px w-100 bg-white">
              <div
                className="progress-bar bg-info"
                role="progressbar"
                style={{
                  width: `${(currentStep + 1) * (100 / steps.length)}%`,
                }}
              ></div>
            </div>
          )}

          <div
            className="d-flex flex-column flex-lg-row-fluid  "
            // style={{ minHeight: `calc(100vh - 286px)` }}
          >
            <div className="d-flex justify-content-start align-items-center flex-column flex-column-fluid">
              <div className="p-4 p-lg-15 w-100  mx-auto">
                <div id="kt_account_profile_details" className="collapse show">
                  <Formik
                    enableReinitialize={true}
                    initialValues={initialValues}
                    validationSchema={onBoardValidationSchema[currentStep]}
                    onSubmit={(values: any, actions: any) =>
                      onSubmit(values, actions.setTouched)
                    }
                  >
                    {({
                      errors,
                      values,
                      setFieldValue,
                      isSubmitting,
                      touched,
                      setErrors,
                    }) => (
                      (
                        <Form className="form">
                          <div className="pb-10 pb-lg-15">
                            <h2 className="fw-bold text-dark mb-0">
                              {steps[currentStep]}
                            </h2>
                          </div>
                          <div className="">
                            {_renderStepContent(
                              currentStep,
                              setFieldValue,
                              values,
                              touched,
                              errors,
                              setErrors
                            )}
                          </div>
                          <div className={`d-flex align-items-center gap-5 pb-6 mt-10 ${currentStep == 0 ? "justify-content-between" : "justify-content-end"}`}>
                            {currentStep != 0 && <div>
                              <button
                                className={`${
                                  currentStep !== 0 ? "btn btn-light" : "hidden"
                                }`}
                                type="button"
                                disabled={currentStep == 3 && isSubmitting}
                                onClick={() => handlePrev()}
                              >
                                {BACK}
                              </button>
                            </div>}
                            {currentStep == 3 && (
                              <div>
                                <button
                                  className="btn btn-light"
                                  type="submit"
                                  disabled={
                                    postBrandInforRes.loadingPost ||
                                    postBusCatRes.loading ||
                                    postLocationRes.loading
                                  }
                                >
                                  {postBrandInforRes.loadingPost ||
                                  postBusCatRes.loading ||
                                  postLocationRes.loading
                                    ? PLEASE_WAIT
                                    : "Skip"}
                                </button>
                              </div>
                            )}
                            {currentStep == 0 && (
                              <div>
                                <button
                                  className="btn btn-primary"
                                  type="submit"
                                  disabled={
                                    postBrandInforRes.loadingPost ||
                                    postBusCatRes.loading ||
                                    postLocationRes.loading
                                  }
                                  onClick={()=>{values.brandInfo.isSkipped = true}}
                                >
                                  {(postBrandInforRes.loadingPost ||
                                  postBusCatRes.loading ||
                                  postLocationRes.loading) && values.brandInfo.isSkipped
                                    ? PLEASE_WAIT
                                    : "Skip and Register"}
                                </button>
                              </div>
                            )}
                            <div>
                              <button
                                className="btn btn-primary"
                                type="submit"
                                disabled={
                                  postBrandInforRes.loadingPost ||
                                  postBusCatRes.loading ||
                                  postLocationRes.loading
                                }
                              >
                                {postBrandInforRes.loadingPost ||
                                postBusCatRes.loading ||
                                postLocationRes.loading ||
                                (postLocationRes.loading && !values.brandInfo.isSkipped)
                                  ? PLEASE_WAIT
                                  : currentStep == 3
                                  ? "Submit"
                                  : NEXT}
                              </button>
                            </div>
                          </div>
                        </Form>
                      )
                    )}
                  </Formik>
                </div>
              </div>
            </div>
          </div>

          {screenWidth < 992 && (
            <>
              <div className="d-flex flex-center flex-wrap py-5 border-top">
                <div className="d-flex fw-normal justify-content-between  gap-4">
                  <span
                    className="text-info cursor-pointer"
                    onClick={() =>
                      openPolicyModal("terms")
                    }
                  >
                    Terms and Conditions
                  </span>
                  <span
                    className="text-info cursor-pointer"
                    onClick={() =>
                      openPolicyModal("privacy")
                    }
                  >
                    Privacy Policy
                  </span>
                  <span
                    className="text-info cursor-pointer"
                    onClick={() =>
                      openPolicyModal("childSafety")
                    }
                  >
                    Child Safety Policy
                  </span>
                  <a
                    onClick={() => {
                      logout();
                      navigate("/auth/login");
                    }}
                    className="text-info cursor-pointer"
                  >
                    Sign Out
                  </a>
                </div>
              </div>
            </>
          )}

          {activePolicy && PolicyComponent && (
            <PolicyModal show={!!activePolicy} onHide={closePolicyModal} title={policyTitle} Component={PolicyComponent} />
          )}
        </div>
      )}
    </>
  );
};

const mapStateToProps = (state: any) => {
  return {
    postBusCatRes: state.addBusinessCatReducer,
    postLocationRes: state.addLocationReducer,
    postBrandInforRes: state.addBrandInfoReducer,

    // get
    loadingCat: state.getBusinessCatReducer.loading,
    loadingUserLoc: state.getUserLocationReducer.loading,
    businessCat: state.getBusinessCatReducer.businessCat,
    locationList: state.getUserLocationReducer.userLocationList,
  };
};

const mapDispatchToProps = (dispatch: any) => {
  return {
    addBrandInfo: (data: any, callback: Function) =>
      dispatch(addBrandInfoAction(data, callback, null, false)),
    postBusinessCat: (data: any, callback: Function) =>
      dispatch(addBusinessCatAction(data, callback)),
    postLocation: (data: any, callback: any) =>
      dispatch(addLocationAction(data, callback)),
    // get
    getLoginDetails: () => dispatch(loginDetails()),
    getBrandInfo: () => dispatch(getBrandInfoAction()),
    getBusinessCat: () => {
      dispatch(getBusinessCatAction());
    },
    getUserLocation: () => dispatch(getUserLocationAction()),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(OnBoardingNew);
