import { Form, Formik } from "formik";
import React, { useEffect, useRef, useState } from "react";
import { connect } from "react-redux";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import ErrorMessage from "../../../../../helpers/ErrorMessage";
import { BACK, NEXT } from "../../../../../helpers/GlobalConstants";
import {
  convert,
  convertToLocalTime,
  getFormData,
  getHashTagFromCaption,
  getObjectFromLocalStorage,
  getTime,
  setObjectInLocalStorage,
  showToastMessageFailure,
  useOutsideAlerter,
} from "../../../../../helpers/helperFunction";
import {
  addPostToSocialChannels,
  addScheduleToSocialChannels,
} from "../../../../../reducers/socialReducers/connectAccount/connectAccountAction";
import { getTemplate } from "../../../../../reducers/socialReducers/template/templateAction";
import Mainsubcategorycomponent from "./screen1/mainsubcategorycomponent";
import AddContentScreen from "./screen2/AddContentScreen";
import SelectPlatformScreen from "./screen3/SelectPlatformScreen";
import { socialRelativePath } from "../../../../../helpers/relativePath";
import {
  SOCIAL_TEMPLATE_UI,
  SOCIAL_VIEW_POST,
} from "../../../../../helpers/RoutesConstant";
import { postOptions } from "../../../../../helpers/globalVariables";
import { KTSVG } from "../../../../../../_metronic/helpers";
import moment from "moment";
import { useWindowSize } from "../../../../../../_helpers/useWindowSize";
import LoadingModal from "@src/app/components/commomComponent/common/Modals/LoadingModal";
import "react-datepicker/dist/react-datepicker.css";
import Flatpickr from "@src/app/components/commomComponent/common/Flatpickr";
import FixedHeader from "@src/app/components/commomComponent/common/FixedHeader";
const steps = ["Select Frame", "Add Caption", "Select Platform"];
interface formObject {
  [key: string]: any;
}

export interface Props {
  addPostRes: string;
  templateInfo: any;
  getTemplateDataDispatch: Function;
  addPostToSocialChannelsDispatch: any;
  addScheduleToSocialChannelsDispatch: any;
  framesData: any;
  loadingStatusForPost: boolean;
  subCategory: any;
}

const AddPost: React.FC<Props> = ({
  addPostRes,
  templateInfo,
  getTemplateDataDispatch,
  addPostToSocialChannelsDispatch,
  addScheduleToSocialChannelsDispatch,
  framesData,
  loadingStatusForPost,
  subCategory,
}) => {
  const params = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  // useState;
  const { isMobile } = useWindowSize();
  const [currentStep, setCurrentStep] = useState(0);
  const [form, setForm] = useState<formObject>({
    Platform: [],
    Caption: "",
  });

  // Date

  // states that handles localstorage for post data
  const platformvalues = getObjectFromLocalStorage("postData");
  const [image, setImage] = useState(
    platformvalues?.templateImage ||
      (subCategory && subCategory[0]?.templates[0]?.templateImageURL)
  );

  const [avgImg, setAvgImg] = useState(
    platformvalues?.averageImage ||
      (subCategory && subCategory[0]?.templates[0]?.imageURL.averageImage)
  );

  const [frameId, setFrameId] = useState(platformvalues?.frameId || "");
  const [templateId, setTemplateId] = useState(params?.id);
  const [subCateIds, setSubCatIds] = useState(
    platformvalues?.subCatIds || location.state
  );
  const [theCaption, setTheCaption] = useState(
    platformvalues?.editedCaption || ""
  );
  const [selectedPlatformPro, setSelectedPlatformPro] = useState(
    getObjectFromLocalStorage("postData")?.selectedPlatformPro
      ? getObjectFromLocalStorage("postData")?.selectedPlatformPro
      : ([] as any)
  );
  const [date, setDate] = useState<any>();
  // const [userId, setUserId] = useState();
  const [captionError, setCaptionError] = useState<boolean>(false);

  const [previewTemplate, setPreviewTemplate] = useState<any>();

  const postModeLocalStorage = getObjectFromLocalStorage("postMode");

  const filterPassedTime = (dateTime: any) => {
    const currentDate = new Date();
    const selectedDate = new Date(dateTime);

    return currentDate.getTime() < selectedDate.getTime();
  };
  const [dateOpen, setDateClose] = useState(false);

  function getTodayWithStoredTime() {
    // get date of today with the time of previous post stored in local storage
    const today = new Date();

    const [hours, minutes, seconds] = getTime(
      postModeLocalStorage.dateTime
    ).split(":");

    today.setHours(parseInt(hours, 10));
    today.setMinutes(parseInt(minutes, 10));

    return today;
  }

  const [dateTime, setDateTime]: any = useState(
    postModeLocalStorage.dateTime
      ? filterPassedTime(postModeLocalStorage.dateTime)
        ? new Date(postModeLocalStorage.dateTime)
        : getTodayWithStoredTime()
      : null
  );

  const [postMode, setPostMode] = useState<any>(postModeLocalStorage);
  let defaultDate = new Date();
  defaultDate.setDate(defaultDate.getDate());
  const [postDate, setPostDate] = useState<any>(
    postModeLocalStorage?.date || defaultDate
  );
  const [postTime, setPostTime] = useState<any>(
    postModeLocalStorage?.time || ""
  );

  const [showPopup, setShowPopup] = useState(false);
  const [showCalender, setShowCalender] = useState(false);

  const [scheduledDateString, setScheduledDateString] = useState(
    `${
      date && postDate !== "" && postTime !== ""
        ? `Post at ${postTime} on ${postDate}`
        : ``
    }`
  );

  const wrapperRef = useRef(null);
  const dateRef = useRef(null);

  useOutsideAlerter(wrapperRef, dateOpen, () => {
    setShowCalender(false);
    setShowPopup(false);
  });

  useEffect(() => {
    if (params.id) {
      getTemplateDataDispatch(params.id);
      setTemplateId(params.id);
    }
  }, [params.id]);

  useEffect(() => {
    if (postMode) {
      setObjectInLocalStorage("postMode", postMode);
    }
  }, [postMode]);

  function _renderStepContent(step: any, templateId?: any) {
    switch (step) {
      case 0:
        return (
          <Mainsubcategorycomponent
            image={image}
            setImage={setImage}
            setAvgImg={setAvgImg}
            frameId={frameId}
            setFrameId={setFrameId}
            templateId={templateId}
            setTemplateId={setTemplateId}
            subCateIds={subCateIds}
            previewTemplate={previewTemplate}
            setPreviewTemplate={setPreviewTemplate}
          />
        );

      case 1:
        return (
          <AddContentScreen
            setTheCaption={setTheCaption}
            theCaption={theCaption}
            captionError={captionError}
            setCaptionError={setCaptionError}
          />
        );

      case 2:
        return (
          <SelectPlatformScreen
            setSelectedPlatformPro={setSelectedPlatformPro}
            selectedPlatformPro={selectedPlatformPro}
            setPostMode={setPostMode}
            postMode={postMode}
            postDate={postDate}
            setPostDate={setPostDate}
            postTime={postTime}
            scheduledDateString={scheduledDateString}
          />
        );

      default:
        return <div>Error</div>;
    }
  }

  const handlePrev = () => {
    currentStep == 0
      ? navigate(socialRelativePath(SOCIAL_TEMPLATE_UI))
      : setCurrentStep(currentStep - 1);
  };

  const onSubmit = async (values: any) => {
    if (currentStep == steps.length - 1) {
      try {
        const platform = selectedPlatformPro.filter((x:any)=> x.socialPlatformId!=7).map((x: any) => {
          return {
            socialPlatformId: x.socialPlatformId,
            id: x.id,
          };
        });

        const { Caption, hashTags } = getHashTagFromCaption(
          platformvalues?.editedCaption.trim()
        );
        const newFormData: any = {
          App: "post",
          frameId: platformvalues?.frameId,
          templateId: platformvalues?.templateId,
          Caption: Caption,
          Platform: JSON.stringify(platform),
          hashTags: hashTags,
        };

        if ((values?.scheduledate || dateTime) && postMode?.id === 102) {
          const updateFormData: any = {
            ...newFormData,
            scheduleDate: date,
            mediaType: "IMAGE",
          };
          addScheduleToSocialChannelsDispatch(updateFormData, () =>
            navigate(socialRelativePath(SOCIAL_VIEW_POST))
          );
        } else if (postMode?.id === 103) {
          const updateFormData: any = {
            ...newFormData,
            categoryId: platformvalues.categoryIds,
            subCategoryId: platformvalues.subCateIds,
            mediaType: "IMAGE",
          };
          addScheduleToSocialChannelsDispatch(updateFormData, () =>
            navigate(socialRelativePath(SOCIAL_VIEW_POST))
          );
        } else {
          const newFormData: any = {
            App: "post",
            templateId: platformvalues?.templateId,
            frameId: platformvalues?.frameId,
            Caption: Caption,
            Platform: JSON.stringify(platform),
            hashTags: hashTags,
            mediaType: "IMAGE",
          };

          addPostToSocialChannelsDispatch(newFormData, () =>
            navigate(socialRelativePath(SOCIAL_VIEW_POST))
          );
        }
      } catch (error: any) {
        showToastMessageFailure();
      }
    } else {
      if (currentStep == 1 && !theCaption.trim()) {
        setCaptionError(true);
      } else if (
        currentStep == 2 &&
        (!selectedPlatformPro ||
          selectedPlatformPro.length === 0 ||
          selectedPlatformPro === undefined)
      ) {
        showToastMessageFailure("Please Select Account");
      } else {
        setCaptionError(false);
        if (postMode) {
          setObjectInLocalStorage("postMode", postMode);
        } else {
          showToastMessageFailure("Please Select Post Mode");
        }
        setCurrentStep(currentStep + 1);
        const storedData = getObjectFromLocalStorage("postData");
        setTheCaption(storedData?.editedCaption || "");
        const newData = {
          ...storedData,
          templateImage: image,
          averageImage: avgImg,

          templateId,
          frameId,
          frameImage: framesData.find((x: any) => x.id == frameId)?.framePath,
          selectedPlatformPro,
          subCateIds,
        };
        setObjectInLocalStorage("postData", newData);
      }
    }
  };

  return (
    <>
      <div className="app-container container-xxl  pt-3">
        <div id="kt_account_profile_details">
          <Formik
            initialValues={{ ...form }}
            onSubmit={(values: any) => onSubmit(values)}
            enableReinitialize={true}
          >
            {({ values, isSubmitting }) => (
              <Form className="form">
                <>
                  <div className="d-flex justify-content-between align-items-center">
                    <FixedHeader>
                      <button
                        className={`btn p-0  p-sm-2 p-xs-2 text-hover-primary ${
                          currentStep == 0 ? "d-hidden" : "d-block"
                        } add-post-desktop-back-btn`}
                        type="button"
                        onClick={() => handlePrev()}
                      >
                        {BACK}
                      </button>

                      <div className="d-flex align-items-center">
                        <div onClick={() => handlePrev()} className="pe-3">
                          <KTSVG
                            path="/media/icons/duotune/arrows/arr063.svg"
                            className=" svg-icon-2qx  cursor-pointer text-hover-primary add-post-mobile-back-btn"
                          />
                        </div>
                        <span className="fs-3 fw-semibold">
                          {subCategory && subCategory[0].name}
                        </span>
                      </div>

                      {currentStep !== steps.length - 1 ? (
                        <button
                          type="submit"
                          className={`btn btn-primary ${isMobile && "btn-sm"}`}
                          disabled={
                            isSubmitting ||
                            (currentStep == 1 &&
                              values?.PlatformId?.length == 0) ||
                            loadingStatusForPost
                          }
                        >
                          {currentStep == steps.length - 1 ? "Post" : NEXT}
                        </button>
                      ) : (
                        <div className="btn-group post-option-dd-trigger">
                          <button
                            type="submit"
                            className={`btn btn-primary ${
                              isMobile && "btn-sm"
                            }`}
                            disabled={
                              (currentStep == 2 &&
                                selectedPlatformPro?.length <= 0) ||
                              (postMode.id === 102 && !date)
                            }
                          >
                            {postMode?.display}
                          </button>
                          <button
                            type="button"
                            className={`btn add-post-btn ${
                              isMobile && "btn-sm"
                            } dropdown-toggle dropdown-toggle-split`}
                            id="dropdownMenuReference"
                            onClick={() => {
                              setShowPopup(true);
                              setShowCalender(false);
                            }}
                          >
                            <span className="sr-only">Toggle Dropdown</span>
                          </button>

                          <div
                            className={
                              showPopup
                                ? "post-option-dropdown dropdown-menu dropdown-menu-lg show"
                                : "post-option-dropdown dropdown-menu dropdown-menu-lg"
                            }
                            aria-labelledby="dropdownMenuReference"
                          >
                            <div
                              ref={wrapperRef}
                              data-kt-menu="true"
                              className=""
                            >
                              {!showCalender ? (
                                postOptions.map((mode: any, index: any) => {
                                  return (
                                    <div
                                      key={index}
                                      className={`cursor-pointer menu-item d-flex flex-column px-5 py-2 ${
                                        mode.id === postMode?.id
                                          ? "bg-light"
                                          : "bg-hover-light"
                                      }`}
                                      onClick={() => {
                                        setPostMode({
                                          ...mode,
                                          dateTime: postMode.dateTime,
                                        });
                                        setObjectInLocalStorage("postMode", {
                                          ...mode,
                                          dateTime: postMode.dateTime,
                                        });
                                        if (mode.id === 102) {
                                          setShowCalender(true);
                                        } else {
                                          setShowPopup(false);
                                        }
                                      }}
                                    >
                                      <a
                                        className={`${
                                          mode.id === 102 ? "menu-link" : ""
                                        } text-dark p-0 fs-5 fw-bold`}
                                      >
                                        {mode.title}
                                      </a>

                                      <div
                                        className={`fs-7 fw-semibold ${
                                          mode.id === 102 && scheduledDateString
                                            ? "text-primary"
                                            : "text-gray-500"
                                        }`}
                                      >
                                        {mode.id === 102 && scheduledDateString
                                          ? scheduledDateString
                                          : mode.subTitle}
                                      </div>
                                    </div>
                                  );
                                })
                              ) : (
                                <div className="d-flex flex-column p-5">
                                  <div ref={dateRef}>
                                    <Flatpickr
                                      defaultDate={dateTime}
                                      onChange={(date: any) => {
                                        setDateTime(date);
                                      }}
                                      setDateClose={setDateClose}
                                    />
                                  </div>

                                  <div className="d-flex gap-5 justify-content-end mt-5">
                                    <button
                                      type="button"
                                      className="btn btn-sm text-muted text-hover-dark fs-5 pb-0"
                                      onClick={() => {
                                        setShowCalender(false);
                                      }}
                                    >
                                      Cancel
                                    </button>
                                    <button
                                      type="button"
                                      className="btn btn-sm text-hover-info fs-5 pb-0"
                                      onClick={() => {
                                        setObjectInLocalStorage("postMode", {
                                          ...postMode,
                                          dateTime: dateTime.toString(),
                                        });
                                        setScheduledDateString(
                                          `Post at
                                            ${moment(dateTime)?.format(
                                              "DD/MM/YYYY hh:mm A"
                                            )}`
                                        );
                                        setDate(
                                          `${convert(dateTime)}T${getTime(
                                            dateTime
                                          )}`
                                        );
                                        setShowCalender(false);
                                        setShowPopup(false);
                                      }}
                                      disabled={!dateTime}
                                    >
                                      Done
                                    </button>
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      )}
                    </FixedHeader>
                  </div>

                  <div className="addpost-steps-wrapper pt-0 pt-md-5">
                    {_renderStepContent(currentStep, params?.id)}
                  </div>
                  {addPostRes && <ErrorMessage err={addPostRes} />}
                </>
              </Form>
            )}
          </Formik>
        </div>
      </div>

      <LoadingModal
        show={loadingStatusForPost}
        loadingText="Posting on Social Media…"
      />
    </>
  );
};

const mapStateToProps = (state: any) => {
  return {
    postDataLoader: state.addPostReducer.loading,
    addPostRes: state.addPostReducer.error,
    loadingStatusForPost: state.postToSocialChannelReducer.loading,
    templateInfo: state.getTemplateReducer.template,
    framesData: state.framesByUserIDReducer.frames.data,

    subCategory: state.relatedSubCategoryReducer?.subCategory?.data,
  };
};

const mapDispatchToProps = (dispatch: any) => {
  return {
    getTemplateDataDispatch: (id: number) => dispatch(getTemplate(id)),
    addPostToSocialChannelsDispatch: (data: object, callback: Function) =>
      dispatch(addPostToSocialChannels(data, callback)),
    addScheduleToSocialChannelsDispatch: (data: object, callback: Function) =>
      dispatch(addScheduleToSocialChannels(data, callback)),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(AddPost);
