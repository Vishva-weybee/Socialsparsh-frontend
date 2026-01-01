import { FC, Fragment, useEffect, useRef, useState } from "react";
import { connect } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import {
  getFont,
  getNFCFont,
  getNFCTemplateLayoutById,
  getTemplateLayoutById,
  postFrameLayout,
  postFrameLayoutAndImage,
  postNFCFrameLayout,
  postNFCFrameLayoutAndImage,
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
import defaultImage from "/media/svg/files/NFC_blank_image.svg";

import "../../../pages/social/template/component/styles/template.scss";
import {
  frameDataModel,
  frameInitialValues,
  frameInputField,
  frameInputFieldModel,
} from "./frameHelper";
import { adminRelativePath } from "@src/app/helpers/relativePath";
import { NFC_CARD_FRAMES, SOCIAL_TEMPLATE_FRAMES } from "@src/app/helpers/RoutesConstant";
import { PLEASE_WAIT } from "@src/app/helpers/GlobalConstants";
import { faL } from "@fortawesome/free-solid-svg-icons";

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
}

const AddNFCFrame: FC<props> = ({
  getFontDispatch,
  fontListData,
  getFrameLayoutByIdDispatch,
  frameDataById,
  updateFrameLayout,
  postFrame
}) => {
  const divRef = useRef<any>();
  const imgRef = useRef<any>();

  const navigate = useNavigate();
  const params: any = useParams();

  const [collpsibleIndex, setCollpsibleIndex] = useState<number>(0);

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

    const divWidth = divRef.current.getBoundingClientRect().width;
    let imgWidth;

    if (align === "Left") {
      return x;
    } else if (align === "Right") {
      // totalWidth of frame - hx (the one which displays in form)
      return divWidth - hx;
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
    if(!values.frameName) {
      return customizeShowToastMessageError("Please Add Frame Name");
    }
    else {
      setSubmitting(true);
      const temp = frameInputField.reduce((acc: any, field: any) => {
        const property = values[field.actual];
        acc[field.actual] = {
          ...property,
          x: setXForPostData(
            property.hx,
            property.x,
            field.actual === "qr",
            property.fontFamilyName,
            property.size,
            property.preference,
            field.display
          ),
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
        navigate(adminRelativePath(NFC_CARD_FRAMES));
        setSubmitting(false);
      };

      const errCallback = () => {
        setSubmitting(false);
      };

      if (!params.id) {
        const frameImageData = getFormData({
          frameImage: values.frameImageURL,
          Name : values.frameName,
        });
        await postFrame(
          frameImageData,
          calculatedValues,
          false,
          callBackFun,
          errCallback
        );
      }
      // frameImageURL => for Edit => string - if no change
      //                              file - if change ( then add id = frameId in formData )

      if (params.id) {
        const frameImageData = getFormData({
          frameImage: values.frameImageURL,
          id: values.frameId,
          Name : values.frameName,
        });

        const isUpdate = typeof values.frameImageURL !== "string" || values.frameName!= frameDataById?.frameDAta?.data.frameName;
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
    if (align === "Left") return x;

    if (align === "Center") return 0;

    // frameWidth - (x + getFieldWidth)
    const divWidth = divRef.current.getBoundingClientRect().width;
    const temp =
      divWidth -
      Number(x) -
      (name === "qr" || name === "companyLogo"
        ? imgRef.current.getBoundingClientRect().width
        : getFieldWidth(
            values[name].fontFamilyName,
            values[name].size,
            frameInputField.find((field: any) => field.actual === name)?.display
          ));

    return temp;
  };

  const handleStop = (
    name: string,
    data: any,
    setValues: Function,
    values: any
  ): void => {
    setCollpsibleIndex(
      frameInputField.findIndex((x: frameInputFieldModel) => x.actual === name)
    );
    function xForCenter(): number {
      const fieldWidth = getFieldWidth(
        values[`${name}`].fontFamilyName,
        values[`${name}`].size,
        frameInputField.find((x: frameInputFieldModel) => x.actual === name)
          ?.display
      );
      const divWidth = divRef.current.getBoundingClientRect().width;
      const qrWidth = imgRef.current.getBoundingClientRect().width;
      return (
        divWidth / 2 - Number(name !== "qr" && name!="companyLogo" ? fieldWidth : qrWidth) / 2
      );
    }
    setValues({
      ...values,
      [name]: {
        ...values[name],
        x: values[name]?.preference === "Center" ? xForCenter() : data.x,
        y: data.y,
        hx: setHXrelativToX(values[name].preference, data.x, name, values),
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
      return 860 - hx - fieldWidth;
    } else if (align === "Center") {
      if (isImage) {
        return x - size / 2;
      }
      return 860 / 2 - fieldWidth / 2;
    }
  };
  const setXInApiData = (values: any) => {
    const temp = frameInputField.reduce((acc: any, field: any) => {
      const property = values[field.actual];
      acc[field.actual] = {
        ...property,
        x: getXCordinate(
          property?.x,
          field.actual === "qr" || field.actual === "companyLogo",
          property.hx,
          property.fontFamilyName,
          property.size,
          property.preference,
          field.display
        ),
      };
      return acc;
    }, {});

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
                        <div className="pb-5">
                          <label
                            htmlFor="frameImageURL"
                            className="fw-bold fs-5 text-dark mb-1"
                          >
                            Frame Name :
                          </label>
                          <input
                            type={"text"}
                            name={"frameName"}
                            className="form-control"
                            value={values.frameName}
                            onChange={(e: any) =>
                              setFieldValue("frameName", e.target.value)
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
                                    {fieldItem.actual === "qr" || fieldItem.actual === "companyLogo" ? (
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
                            className="template-parent-div-background NFCtemplate-parent-div shadow-sm border border-gray-400 bg-white"
                            style={{
                              width: "100%",
                              height: `540px`,
                              backgroundImage: values?.frameImageURL
                                ? `url("${getImage(values?.frameImageURL)}")`
                                : `url(${defaultImage})`,
                            }}
                            ref={divRef}
                          >
                            {frameInputField.map(
                              (field: frameInputFieldModel, index: number) => {
                                const property = field.actual;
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
                                        {field.actual !== "qr" && field.actual!=="companyLogo" ? (
                                          <div
                                            className="position-absolute"
                                            style={{
                                              fontSize: `${values[property]?.size}px`,
                                              color: `${values[property]?.color}`,
                                              fontFamily: `${getFontFamilyById(
                                                Number(
                                                  values[property]?.fontFamilyId
                                                )
                                              )}`,
                                              lineHeight: `${Number(
                                                values[property]?.size
                                              )}px`,
                                            }}
                                          >
                                            {field.display}
                                          </div>
                                        ) : (
                                          <div
                                            style={{
                                              width: `${values[property]?.size}px`,
                                              height: `${values[property]?.size}px`,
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
                                              src="/media/svg/files/NFC_blank_image.svg"
                                              alt="yourImage"
                                              id="qr"
                                              className="fit-image-edit border border-gray-400"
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
                        <div className="d-flex justify-content-end align-items-center p-5">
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
    fontListData: state.NFCfontFamilyReducer,
    frameDataById: state.getNFCFrameDatabyIdReducer,
  };
};

const mapDispatchToProps = (dispatch: any) => {
  return {
    getFrameLayoutByIdDispatch: (id: any) =>
      dispatch(getNFCTemplateLayoutById(id)),
    getFontDispatch: () => dispatch(getNFCFont()),
    postFrame: (
      frameImage: any,
      frameLayout: any,
      isUpdate: boolean,
      callBack?: Function,
      errCallback?: Function
    ) =>
      dispatch(
        postNFCFrameLayoutAndImage(
          frameImage,
          frameLayout,
          isUpdate,
          callBack,
          errCallback
        )
      ),
    updateFrameLayout: (frameLayout: any, callBack?: Function) =>
      dispatch(postNFCFrameLayout(frameLayout, callBack)),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(AddNFCFrame);
