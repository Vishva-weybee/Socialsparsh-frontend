import { FC, Fragment, useEffect, useRef, useState } from "react";
import { connect } from "react-redux";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import {
  assignFrameToUser,
  getFont,
  getTemplateLayoutById,
  postFrameLayout,
  postFrameLayoutAndImage,
} from "../../../../reducers/socialReducers/template/templateAction";
import Loader from "../../../commomComponent/common/Loader";
import ErrorMessage from "../../../../helpers/ErrorMessage";
import WebFont from "webfontloader";
import FramesWithUserData from "./FramesWithUserData";
import { CanvasModal } from "../../bot/EditBot/EditBotMobileModal/CanvasModal";
import AssignFrameToUser from "./AssignFrameToUser";
import TextField from "./TextField";
import ImageField from "./ImageField";
import { Formik } from "formik";
import FrameDraggable from "../../social/template/component/editLayoutPage/FrameDraggable";
import {
  customizeShowToastMessageError,
  customizeShowToastMessageSuccess,
  getFieldWidth,
  getFormData,
  getImage,
  replaceImage,
} from "../../../../helpers/helperFunction";
import defaultImage from "/media/svg/files/blank-image.svg";

import "../../../pages/social/template/component/styles/template.scss";
import {
  frameDataModel,
  frameInitialValues,
  frameInputField,
  frameInputFieldModel,
} from "./frameHelper";
import { adminRelativePath, socialRelativePath } from "@src/app/helpers/relativePath";
import { SOCIAL_TEMPLATE_FRAMES, SOCIAL_VIEW_FRAMES } from "@src/app/helpers/RoutesConstant";
import { PLEASE_WAIT } from "@src/app/helpers/GlobalConstants";
import { faL } from "@fortawesome/free-solid-svg-icons";
import { getBrandInfoAction } from "@src/app/reducers/onBoardingReducers/onboardingAction";

/* IMPORTANT NOTES */
/* (for the Tearms that used in Frame module) */

/* HX - used for form / just to display there / One which displays in form */
/* X - used for the actual value that is being sent via API */

// When you drag Text/Image, it's need to calculate HX relative to X
// When you change cordinates by form, You need to calculate X relative to HX

/* Also need to calculate X & HX according to changes in ALIGN */

interface props {
  getFontDispatch: Function;
  fontListData: any;
  getFrameLayoutByIdDispatch: Function;
  frameDataById: any;
  postFrame: Function;
  updateFrameLayout: Function;
  getBrandInfo : Function;
  brandInfo: any;
  error: any;
  loading: boolean;
}

const AddFrame: FC<props> = ({
  getFontDispatch,
  fontListData,
  getFrameLayoutByIdDispatch,
  frameDataById,
  updateFrameLayout,
  postFrame,
  brandInfo,
  getBrandInfo,
  loading,
}) => {
  const divRef = useRef<any>(null);
  const imgRef = useRef<any>();

  const navigate = useNavigate();
  const params: any = useParams();
  const location = useLocation();
  const isAdmin = location.pathname.includes("admin");

  const [collpsibleIndex, setCollpsibleIndex] = useState<number>(0);
  const [ScreenScaleFactor, SetScreenScaleFactor] = useState<number>(1);

  // if in Edit mode then call FrameLayoutByID (id = params.id)
  useEffect(() => {
    if (params.id) {
      getFrameLayoutByIdDispatch(params.id);
    }
  }, [params.id]);

  // Get all the Fonts from our DB
  useEffect(() => {
    getFontDispatch();
  }, []);

  useEffect(()=>{
    if(!isAdmin){
      getBrandInfo();
    }
  },[isAdmin])

  useEffect(() => {
    if (brandInfo?.data) {      
    frameInputField.forEach(field => {
      let actualValue = brandInfo?.data?.[field.actual] || '';
      if (field.actual === 'address') {
        actualValue = `${brandInfo?.data?.address1} ${brandInfo?.data?.address2}${brandInfo?.data?.address3}`.trim().replace(/,+$/, '');
      }
      if (field.actual === 'logo') {
        actualValue = `${brandInfo?.data?.companyLogo}?v=${Math.random()}` || '';
      }
      if (field.actual === 'website') {
        actualValue = brandInfo?.data?.website || '';
      }
      field.value = actualValue;
    });
    }
  }, [brandInfo]);

  // When fonts get called then load all that fonts via WebFont.load
  useEffect(() => {
    if (fontListData.fontList.data) {
      WebFont.load({
        google: {
          families: fontListData.fontList.data.map((font: any) => font.name),
        },
      });
    }
  }, [fontListData.fontList.data]);
  
  const BASE_WIDTH = 500;
  const getScaleFactor = () => {
    const divWidth = divRef?.current?.getBoundingClientRect()?.width-2;
    return divWidth / BASE_WIDTH;
  };

  useEffect(()=>{
    SetScreenScaleFactor(getScaleFactor());
  })

  const setXForPostData = (
    hx: any,
    x: any,
    isImage: boolean,
    fontfamily: string,
    size: any,
    align: "Left" | "Right" | "Center" = "Left",
    fieldName: string
  ) => {
    let text = fieldName;
    let font = size + "px " + fontfamily;
    // Create a canvas element
    let canvas = document.createElement("canvas");
    // Get the canvas 2D context
    let context: any = canvas.getContext("2d");
    // Set the font
    context.font = font;
    let fieldWidth = context.measureText(text).width - 10;
    const scaleFactor = getScaleFactor();

    const divWidth = divRef.current.getBoundingClientRect().width;
    let imgWidth;

    if (align === "Left") {
      return x;
    } else if (align === "Right") {
      // totalWidth of frame - hx (the one which displays in form)
      return (divWidth - hx)/scaleFactor;
      // OR
      // calulated x + fieldwidth
      // return x + fieldWidth;
    } else if (align === "Center") {
      if (isImage) {
        imgWidth = imgRef.current.getBoundingClientRect().width;
        return x + imgWidth / 2;
      }
      return fieldWidth / 2 + x;
    }
  };

  const handleSaveFrame = async (values: any, setSubmitting: Function) => {
    const scaleFactor = getScaleFactor();
    if (!values.frameImageURL) {
      return customizeShowToastMessageError("Please Add Frame Image");
    } else {
      setSubmitting(true);
      const temp = frameInputField.reduce((acc: any, field: any) => {
        const property = values[field.actual];
        acc[field.actual] = {
          ...property,
          x: setXForPostData(
            property.hx/scaleFactor,
            property.x/scaleFactor,
            field.actual === "logo",
            property.fontFamilyName,
            property.size,
            property.preference,
            field?.value ? field?.value : field.display
          ),
          y : property.y/scaleFactor,
          hx : property.hx/scaleFactor
        };
        return acc;
      }, {});

      const calculatedValues = {
        ...values,
        ...temp,
      };

      const callBackFun = () => {
        customizeShowToastMessageSuccess(
          `Frame ${params.id ? "Updated" : "Added"} Successfully`
        );
        isAdmin && navigate(adminRelativePath(SOCIAL_TEMPLATE_FRAMES));
        setSubmitting(false);
      };

      const AssignFrameUserCallBackFun = ()=>{
        navigate(socialRelativePath(SOCIAL_VIEW_FRAMES));
        setSubmitting(false);
      }

      const errCallback = () => {
        setSubmitting(false);
      };

      if (!params.id) {
        const frameImageData = getFormData({
          frameImage: values.frameImageURL,
        });
        await postFrame(
          frameImageData,
          calculatedValues,
          false,
          callBackFun,
          errCallback,
          isAdmin ,
          AssignFrameUserCallBackFun
        );
      }
      // frameImageURL => for Edit => string - if no change
      //                              file - if change ( then add id = frameId in formData )

      if (params.id) {
        const frameImageData = getFormData({
          frameImage: values.frameImageURL,
          id: values.frameId,
        });
        const isUpdate = typeof values.frameImageURL !== "string";
        isUpdate
          ? await postFrame(
              frameImageData,
              calculatedValues,
              isUpdate,
              callBackFun,
              errCallback
            )
          : await updateFrameLayout(calculatedValues, callBackFun);
      }
    }
  };

  const setHXrelativToX = (
    align: "Left" | "Center" | "Right",
    x: number | string,
    name: string,
    values: any
  ) => {
    const scaleFactor = getScaleFactor();
    if (align === "Left") return x;

    if (align === "Center") return 0;

    // frameWidth - (x + getFieldWidth)
    const divWidth = divRef.current.getBoundingClientRect().width;
    const temp =
      divWidth -
      Number(x) -
      (name === "logo"
        ? imgRef.current.getBoundingClientRect().width
        : getFieldWidth(
            values[name].fontFamilyName,
            values[name].size*scaleFactor,
            frameInputField.find((field: any) => field.actual === name)?.value ? frameInputField.find((field: any) => field.actual === name)?.value : frameInputField.find((field: any) => field.actual === name)?.display
          ));

    return temp;
  };

  const handleStop = (
    name: string,
    data: any,
    setValues: Function,
    values: any
  ): void => {
    const scaleFactor = getScaleFactor();
    setCollpsibleIndex(
      frameInputField.findIndex((x: frameInputFieldModel) => x.actual === name)
    );
    function xForCenter(): number {
      const fieldWidth = getFieldWidth(
        values[`${name}`].fontFamilyName,
        values[`${name}`].size*scaleFactor,
        frameInputField.find((field: any) => field.actual === name)?.value ? frameInputField.find((field: any) => field.actual === name)?.value : frameInputField.find((field: any) => field.actual === name)?.display
      );
      const divWidth = divRef.current.getBoundingClientRect().width;
      const logoWidth = imgRef.current.getBoundingClientRect().width;
      return (
        divWidth / 2 - Number(name !== "logo" ? fieldWidth : logoWidth) / 2
      );
    }
     
    const newHXValue = setHXrelativToX(values[name].preference, parseInt((data.x).toFixed(0)), name, values); 
    setValues({
      ...values,
      [name]: {
        ...values[name],
        x: values[name]?.preference === "Center" ? xForCenter() : parseInt((data. x).toFixed(0)),
        y: parseInt((data.y).toFixed(0)),
        hx: parseInt((newHXValue as number).toFixed(0)),
      },
    });
  };

  const getXCordinate = (
    x: any,
    isImage: boolean,
    hx: any,
    fontfamily: string,
    size: any,
    align: "Left" | "Right" | "Center" = "Left",
    fieldName: string
  ) => {
    const fieldWidth = getFieldWidth(fontfamily, size, fieldName);

    if (align === "Left") {
      return hx;
    } else if (align === "Right") {
      if (isImage) {
        return x - size;
      }
      return 500 - hx - fieldWidth;
    } else if (align === "Center") {
      if (isImage) {
        return x - size / 2;
      }
      return 500 / 2 - fieldWidth / 2;
    }
  };
  const setXInApiData = (values: any) => {
    const temp = frameInputField.reduce((acc: any, field: any) => {
      const property = values[field.actual];
      acc[field.actual] = {
        ...property,
        x: parseInt(getXCordinate(
          property?.x,
          field.actual === "logo",
          property.hx,
          property.fontFamilyName,
          property.size,
          property.preference,
          field.display
        ).toFixed(2)),
        hx : parseInt(property.hx.toFixed(0)),
        y : parseInt(property.y.toFixed(0))
      };
      return acc;
    }, {});

    console.log("Return : ",{ ...values, ...temp });
    return { ...values, ...temp };
  };

  const getFontFamilyById = (fontId: number) => {
    const fontFamily = fontListData?.fontList?.data?.find(
      (font: any) => font.id === fontId
    );
    return fontFamily?.name;
  };

  if (fontListData.loading || frameDataById?.loading)
    return <Loader fullScreen />;

  return (
    <>
      {fontListData.error && <ErrorMessage err={fontListData.error} />}
      {frameDataById.error && <ErrorMessage err={frameDataById.error} />}
      {(params.id
        ? !frameDataById?.loading &&
          frameDataById?.frameDAta?.success &&
          frameDataById?.frameDAta?.data
        : true) &&
        !fontListData.loading && (
          <div className="add-frame-wrapper">
            <Formik
              initialValues={
                params.id
                  ? setXInApiData(frameDataById?.frameDAta?.data)
                  : frameInitialValues
              }
              onSubmit={(values: any) => {}}
            >
              {({
                values,
                setFieldValue,
                setValues,
                isSubmitting,
                setSubmitting,
              }) => (
                <>
                  <div
                    className="d-flex  justify-content-between custom-flex-wrap"
                    style={{ maxHeight: "92vh" }}
                  >
                    {/* Accordian / Edit panel */}
                    <div className="p-3 pt-5 border-secondary border-right bg-white custom-width">
                      <div className="overflow-auto">
                        <div className="pb-5">
                          <label
                            htmlFor="frameImageURL"
                            className="fw-bold fs-5 text-dark mb-1"
                          >
                            Frame Image :
                          </label>
                          <input
                            type={"file"}
                            name={"frameImageURL"}
                            accept={".png, .jpeg, .jpg"}
                            className="form-control"
                            value={undefined}
                            onChange={(e: any) =>
                              setFieldValue("frameImageURL", e.target.files[0])
                            }
                          />
                        </div>

                        {/* Accordian */}
                        <div className="accordion" id={`kt_accordion_1`}>
                          {frameInputField.map(
                            (
                              fieldItem: frameInputFieldModel,
                              index: number
                            ) => {
                              return (
                                <div
                                  className="accordion-item rounded-0"
                                  key={index}
                                >
                                  <h2
                                    className="accordion-header rounded-0 border-right-0 border-left-0"
                                    id={`kt_accordion_1_header_${index}`}
                                  >
                                    <button
                                      className={`accordion-button fs-4 fw-bold p-4 rounded-0 border-right-0 border-left-0 ${
                                        index === collpsibleIndex
                                          ? ""
                                          : "collapsed"
                                      }`}
                                      type="button"
                                      data-bs-toggle="collapse"
                                      data-bs-target={`#kt_accordion_1_body_${index}`}
                                      aria-expanded={`${
                                        index === 1 ? "true" : "false"
                                      }`}
                                      aria-controls={`kt_accordion_1_body_${index}`}
                                    >
                                      {fieldItem.display}
                                    </button>
                                  </h2>
                                  <div
                                    id={`kt_accordion_1_body_${index}`}
                                    className={`accordion-collapse collapse p-3 border-right-0 border-left-0 ${
                                      index === collpsibleIndex ? "show" : ""
                                    }`}
                                    aria-labelledby={`kt_accordion_1_header_${index}`}
                                    data-bs-parent={"#kt_accordion_1"}
                                  >
                                    {fieldItem.actual === "logo" ? (
                                      <ImageField
                                        name={`${fieldItem.actual}`}
                                        imgRef={imgRef}
                                        divRef={divRef}
                                      />
                                    ) : (
                                      <TextField
                                        fontData={fontListData.fontList.data}
                                        name={`${fieldItem.actual}`}
                                        divRef={divRef}
                                      />
                                    )}
                                  </div>
                                </div>
                              );
                            }
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="d-flex w-100 card bg-transparent flex-row custom-flex-wrap">
                      {/* Main Frame / Dragabbles */}
                      <div className="d-flex justify-content-between flex-column w-100">
                        <div
                          className="d-flex justify-content-center align-items-center  flex-column custom-height"
                         
                        >
                          <div
                            className="template-parent-div-background template-parent-div shadow-sm border border-gray-400 bg-white"
                            style={{
                              width: "100%",
                              height: `500px`,
                              backgroundImage: values?.frameImageURL
                                ? `url("${getImage(values?.frameImageURL)}")`
                                : `url(${defaultImage})`,
                              boxSizing : "unset"
                            }}
                            ref={divRef}
                          >
                            {frameInputField.map(
                              (field: frameInputFieldModel, index: number) => {
                                const property = field.actual;
                                const scaleFactor = getScaleFactor();
                                return (
                                  values[property]?.isDisplay && (
                                    <Fragment key={index}>
                                      <FrameDraggable
                                        fieldData={values[property]}
                                        handleStop={(data: any) =>
                                          handleStop(
                                            property,
                                            data,
                                            setValues,
                                            values
                                          )
                                        }
                                      >
                                        {field.actual !== "logo" ? (
                                          <div
                                            className="position-absolute"
                                            style={{
                                              fontSize: `${values[property]?.size * scaleFactor}px`,
                                              color: `${values[property]?.color}`,
                                              fontFamily: `${getFontFamilyById(
                                                Number(
                                                  values[property]?.fontFamilyId
                                                )
                                              )}`,
                                              lineHeight: `${Number(
                                                values[property]?.size * scaleFactor
                                              )}px`,
                                            }}
                                          >
                                          {(!isAdmin && field.value) ? field.value : field.display}
                                          </div>
                                        ) : (
                                          <div
                                            style={{
                                              width: `${values[property]?.size * (scaleFactor ? scaleFactor : 1)}px`,
                                              height: `${values[property]?.size*scaleFactor}px`,
                                              position: "absolute",
                                            }}
                                            className={
                                              values[property].isDisplay
                                                ? ""
                                                : "hidden"
                                            }
                                            ref={imgRef}
                                          >
                                            <img
                                              src={(field?.value && !isAdmin) ? field?.value : "/media/svg/files/blank-image.svg"}
                                              alt="yourImage"
                                              id="Logo"
                                              className={`border border-gray-400 ${isAdmin ? "fit-image-edit" : "fit-image-logo"}`}
                                              draggable={false}
                                              onError={(error: any) =>
                                                replaceImage(error)
                                              }
                                            />
                                          </div>
                                        )}
                                      </FrameDraggable>
                                    </Fragment>
                                  )
                                );
                              }
                            )}
                          </div>
                        </div>

                        {/* Save Button */}
                        <div className="d-flex justify-content-end align-items-center p-5 gap-3 action-container">
                        <button
                            type="button"
                            className="btn btn-secondary"
                            onClick={() => 
                              isAdmin ? navigate(adminRelativePath(SOCIAL_TEMPLATE_FRAMES)) : navigate(socialRelativePath(SOCIAL_VIEW_FRAMES))
                            }
                            disabled={isSubmitting}
                          >
                           Cancel
                          </button>
                          <button
                            type="button"
                            className="btn btn-primary"
                            onClick={() =>
                              handleSaveFrame(values, setSubmitting)
                            }
                          >
                            {isSubmitting ? PLEASE_WAIT : "Save Frame"}
                          </button>
                        </div>
                      </div>

                      {/* Frame Preview on user's data */}
                      {isAdmin && 
                        <div className="card m-5" style={{ width: "630px" }}>
                        <div className="overflow-auto p-5">
                          <FramesWithUserData
                            uploadFile={getImage(values?.frameImageURL)}
                            frameData={values}
                            fontListData={fontListData}
                          />
                        </div>
                      </div>
                      }
                      
                    </div>
                  </div>
                </>
              )}
            </Formik>
          </div>
        )}
    </>
  );
};

const mapStateToProps = (state: any) => {
  return {
    fontListData: state.fontFamilyReducer,
    frameDataById: state.getFrameDatabyIdReducer,
    brandInfo: state.addBrandInfoReducer.res,
    loading: state.addBrandInfoReducer.loading,
    error: state.addBrandInfoReducer.error,
  };
};

const mapDispatchToProps = (dispatch: any) => {
  return {
    getFrameLayoutByIdDispatch: (id: any) =>
      dispatch(getTemplateLayoutById(id)),
    getFontDispatch: () => dispatch(getFont()),
    postFrame: (
      frameImage: any,
      frameLayout: any,
      isUpdate: boolean,
      callBack?: Function,
      errCallback?: Function,
      isAdmin?: boolean,
      AssignFrameUserCallBackFun?: Function
    ) =>
      dispatch(
        postFrameLayoutAndImage(
          frameImage,
          frameLayout,
          isUpdate,
          callBack,
          errCallback,
          isAdmin,
          AssignFrameUserCallBackFun
        )
      ),
    updateFrameLayout: (frameLayout: any, callBack?: Function) =>
      dispatch(postFrameLayout(frameLayout, callBack)),
    getBrandInfo: (id: any) => dispatch(getBrandInfoAction(id && id)),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(AddFrame);
