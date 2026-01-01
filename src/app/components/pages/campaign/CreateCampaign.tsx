import { ErrorMessage, Field, Form, Formik } from "formik";
import FixedHeader from "../../commomComponent/common/FixedHeader";
import { Title } from "../../commomComponent/common/Title";
import defaultImage from "/media/svg/files/blank-image.svg";
import defaultUserImage from "/media/svg/avatars/blank-dark.svg";
import { TextCompo } from "./TextCompo";
import { ImageCompo } from "./ImageCompo";
import { Fragment, useEffect, useState } from "react";
import { connect } from "react-redux";
import { getFont } from "@src/app/reducers/socialReducers/template/templateAction";
import WebFont from "webfontloader";
import {
  addNewCampaignAction,
  getCampaignByIdAction,
} from "@src/app/reducers/campaignReducers/campaignAction";
import { useAppDispatch, useAppSelector } from "@src/app/hooks/hook";
import { string, object } from "yup";
import {
  getImage,
  objectToFormData,
  showToastMessageSuccess,
  slugifyy,
} from "@src/app/helpers/helperFunction";
import {
  CampaignValueModel,
  campaignInitialValue,
  campaignInputField,
  campaignTextFields,
} from "./campaignHelper";
import { showToastErrorMessage } from "../card/helper";
import LoadingBtn from "../../commomComponent/common/LoadingBtn";
import { useNavigate, useParams } from "react-router";
import Loader from "../../commomComponent/common/Loader";
import {
  adminRelativePath,
  campaignRelativePath,
} from "@src/app/helpers/relativePath";
import { CAMPAIGN_LISTING } from "@src/app/helpers/RoutesConstant";
import { Rnd } from "react-rnd";

interface PropsModel {
  fontListData: any;
  getFontDispatch: any;
}

const CreateCampaign: React.FC<PropsModel> = ({
  fontListData,
  getFontDispatch,
}) => {
  const dispatch = useAppDispatch();
  const { campByIdLoading, campByIdData, campByIdError } = useAppSelector(
    (state: any) => state.campaignReducer
  );
  const params: any = useParams();
  const navigate = useNavigate();
  const isAdmin = localStorage.getItem("role") === "Admin";
  const [collpsibleIndex, setCollpsibleIndex] = useState<number>(0);
  const [isCopy, setIsCopy] = useState<{ copy: boolean; msg: string }>({
      copy: false,
      msg: "",
    });
    const [isTime, setIsTime] = useState<boolean>(false);
  
    const copyToClipBoard = async (link:any) => {
      try {
        await navigator.clipboard.writeText(link);
        setIsCopy({ copy: true, msg: "Copied!" });
        setIsTime(true);
        setTimeout(() => {
          setIsTime(false);
        }, 1500);
      } catch (err) {
        setIsCopy({ copy: false, msg: "Failed to copy!" });
      }
    };

  // if in Edit mode then call GetCampaignById (id = params.campId)
  useEffect(() => {
    if (params.campId) {
      dispatch(getCampaignByIdAction(params.campId));
    }
  }, [params.campId]);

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

  const handleStop = (
    name: string,
    data: any,
    setValues: Function,
    values: CampaignValueModel
  ): void => {
    setCollpsibleIndex(
      campaignInputField.findIndex((x: any) => x.actual === name)
    );
    setValues({
      ...values,
      [name]: {
        ...values[name as keyof CampaignValueModel],
        x: Math.floor(data.x),
        y: Math.floor(data.y),
      },
    });
  };

  const handleResize = (
    name: string,
    data: any,
    setValues: Function,
    values: CampaignValueModel
  ): void => {
    setCollpsibleIndex(
      campaignInputField.findIndex((x: any) => x.actual === name)
    );
    const current = values[name as keyof CampaignValueModel];
    setValues({
      ...values,
      [name]: {
        ...current,
        width: current.width + data.width,
        height: current.height,
        x: Math.floor(data.x),
        y: Math.floor(data.y),
      },
    });
  };

  const handleImageStop = (
    data: any,
    setValues: Function,
    values: CampaignValueModel
  ): void => {
    setCollpsibleIndex(0);
    setValues({
      ...values,
      imageX: Math.floor(data.x),
      imageY: Math.floor(data.y),
    });
  };
  const handleImageResize = (
    data: any,
    setValues: Function,
    values: CampaignValueModel
  ): void => {
    setCollpsibleIndex(0);
    setValues({
      ...values,
      imageLength: values.imageLength + data.width,
      imageHeight: values.imageHeight + data.height,
      imageX: Math.floor(data.x),
      imageY: Math.floor(data.y),
    });
  };

  const setX = (txtField: campaignTextFields, operation: "Edit" | "Submit") => {
    let a;
    // if (!txtField) return;
    if (txtField?.align == "right") {
      a =
        operation === "Submit"
          ? txtField?.x + txtField?.width
          : txtField?.x - Number(Math.abs(txtField?.width).toFixed(0));
    } else if (txtField?.align == "center") {
      a =
        operation === "Submit"
          ? txtField?.x + txtField?.width / 2
          : Number(Math.abs(txtField?.x - txtField?.width / 2).toFixed(0));
    } else {
      a = txtField?.x;
    }
    return a;
  };

  const handleSubmit = async (values: CampaignValueModel) => {
    if (!values.campaignImage && !values.campaignImagePath) {
      showToastErrorMessage("Please add Campaign Image");
      return;
    }
    values = {
      ...values,
      imageX :values.imageX,
      imageY :values.imageY,
      txt1: {
        ...values.txt1,
        x :setX(values.txt1, "Submit"),
      },
      txt2: {
        ...values.txt2,
        x:setX(values.txt2, "Submit"),
      },
      txt3: {
        ...values.txt3,
        x:setX(values.txt3, "Submit"),
      },
    };

    const res = objectToFormData(values);
    values.campaignImage && res.set("campaignImage", values.campaignImage);
    values.bannerImage && res.set("bannerImage", values.bannerImage);

    await dispatch(
      addNewCampaignAction(
        res,
        () => {
          showToastMessageSuccess(
            `Campaign is ${params.campId ? "edited" : "added"} successfully`
          );
          if (isAdmin) {
            navigate(adminRelativePath("manage/campaign"));
          } else {
            navigate(campaignRelativePath(CAMPAIGN_LISTING));
          }
        },
        (errMsg: string) => {
          showToastErrorMessage(errMsg);
        }
      )
    );
  };

  const validationSchema = object({
    campaignName: string().required("Campaign Name is required"),
    url: string().required("URL is required"),
  });

  const prepareModel = (values: CampaignValueModel) => {
    const update = {
      ...values,
      txt1: {
        ...values?.txt1,
        x: setX(values?.txt1, "Edit"),
      },
      txt2: {
        ...values?.txt2,
        x: setX(values?.txt2, "Edit"),
      },
      txt3: {
        ...values?.txt3,
        x: setX(values?.txt3, "Edit"),
      },
    };
    return update;
  };

  if (campByIdLoading) {
    return <Loader fullScreen />;
  }

  return (
    <div className="app-container container-xxl pt-3 pt-lg-0">
      <div className="d-flex justify-content-between">
        <FixedHeader>
          <Title
            titleName={`${params.campId ? "Edit" : "Create New"} Campaign`}
            breadcrumbClass="d-none"
            path={isAdmin ? null : campaignRelativePath(CAMPAIGN_LISTING)}
          ></Title>
        </FixedHeader>
      </div>
      <Formik
        enableReinitialize
        initialValues={
          params.campId
            ? prepareModel(campByIdData?.data)
            : campaignInitialValue
        }
        onSubmit={async (values) => handleSubmit(values)}
        validationSchema={validationSchema}
      >
        {({
          isSubmitting,
          values,
          setFieldValue,
          setValues,
          touched,
          errors,
        }) => {
          return (
            <div>
              <Form>
                <div className="card p-5">
                  <div className="row">
                    <div
                      className="col-12 col-lg-7 campaign-img-wrapper"
                      style={{ overflow: "auto" }}
                    >
                      <div
                        className="card card-body d-flex flex-start p-0 rounded-0"
                        style={{
                          maxWidth: "500px",
                          width: "500px",
                        }}
                      >
                        <div className="mh-100 mw-100 d-flex">
                          <img
                            style={{
                              maxWidth: "100%",
                              maxHeight: "100%",
                              objectFit: "contain",
                            }}
                            src={
                              values?.campaignImage
                                ? getImage(values?.campaignImage)
                                : values?.campaignImagePath
                                ? values?.campaignImagePath
                                : defaultImage
                            }
                          />
                          {campaignInputField.map(
                            (field: any, index: number) => {
                              const prop =
                                values[
                                  field.actual as keyof CampaignValueModel
                                ];
                              return (
                                <Fragment key={index}>
                                  {field.type === "text" ? (
                                    prop?.isDisplay && (
                                      <Rnd
                                        default={{ ...prop }}
                                        position={{
                                          x:Math.floor(prop.x),
                                          y: Math.floor(prop.y),
                                        }}
                                        style={{
                                          fontFamily: prop?.font,
                                          fontSize: `${prop.size}px`,
                                          lineHeight: `${prop.size}px`,
                                          color: prop.color,
                                          border: "1px solid black",
                                          position: "absolute",
                                          width: prop.width,
                                          padding: 0,
                                          margin: 0,
                                          textAlign: prop?.align,
                                          fontWeight: prop?.isBold
                                            ? "bold"
                                            : "normal",
                                        }}
                                        size={{
                                          width: prop.width,
                                          height: prop.height,
                                        }}
                                        minHeight={"20px"}
                                        bounds={"parent"}
                                        onDragStop={(e, data) => {
                                          handleStop(
                                            field.actual,
                                            data,
                                            setValues,
                                            values
                                          );
                                        }}
                                        onResizeStop={(
                                          e,
                                          dir,
                                          elref,
                                          delta,
                                          position
                                        ) => {
                                          handleResize(
                                            field.actual,
                                            { ...delta, ...position },
                                            setValues,
                                            values
                                          );
                                        }}
                                      >
                                        {field.display}
                                      </Rnd>
                                    )
                                  ) : (
                                    <>
                                      {values?.isImageDisplay && (
                                        <Rnd
                                          position={{
                                            x: Math.floor(values.imageX),
                                            y: Math.floor(values.imageY),
                                          }}
                                          style={{
                                            backgroundImage: `url(${defaultUserImage})`,
                                            height: values.imageHeight,
                                            width: values.imageLength,
                                            borderRadius:
                                              values.imageType === "circle"
                                                ? "50%"
                                                : "",
                                            position: "absolute",
                                            backgroundSize: "cover",
                                            backgroundRepeat: "no-repeat",
                                          }}
                                          size={{
                                            height: values.imageHeight,
                                            width: values.imageLength,
                                          }}
                                          bounds={"parent"}
                                          onResizeStop={(
                                            e,
                                            dir,
                                            eleRef,
                                            delta,
                                            pos
                                          ) =>
                                            handleImageResize(
                                              { ...delta, ...pos },
                                              setValues,
                                              values
                                            )
                                          }
                                          onDragStop={(e, data) =>
                                            handleImageStop(
                                              data,
                                              setValues,
                                              values
                                            )
                                          }
                                        ></Rnd>
                                      )}
                                    </>
                                  )}
                                </Fragment>
                              );
                            }
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="col-12 col-lg-5">
                      <div className="mb-3">
                        <label
                          className="form-check-label fw-bold mb-3 required"
                          htmlFor="campaignImage"
                        >
                          Upload Image
                        </label>
                        <input
                          type={"file"}
                          name={"campaignImage"}
                          accept={".jpeg, .jpg"}
                          className="form-control"
                          value={undefined}
                          id="campaignImage"
                          onChange={(e: any) =>
                            setFieldValue("campaignImage", e.target.files[0])
                          }
                        />
                      </div>
                      <div className="accordion" id={`kt_accordion_1`}>
                        {campaignInputField.map(
                          (fieldItem: any, index: number) => {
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
                                  {fieldItem.type === "img" ? (
                                    <ImageCompo index={index} setFieldValue={setFieldValue}/>
                                  ) : (
                                    <TextCompo
                                      name={fieldItem.actual}
                                      fontData={fontListData.fontList.data}
                                      index={index}
                                    />
                                  )}
                                </div>
                              </div>
                            );
                          }
                        )}
                      </div>
                      {isAdmin && (
                        <div className="row px-4">
                          <div className="col-md-4 form-check mt-3">
                            <Field
                              type="checkbox"
                              className={`form-check-input`}
                              name={"waterMark"}
                              id={`waterMark`}
                            />
                            <label
                              className="form-check-label  fs-6 text-dark"
                              htmlFor="waterMark"
                            >
                              Show Watermark
                            </label>
                          </div>
                          <div className="col-md-4  form-check mt-3">
                            <Field
                              type="checkbox"
                              className={`form-check-input`}
                              name={"isEditable"}
                              id={`isEditable`}
                            />
                            <label
                              className="form-check-label  fs-6 text-dark"
                              htmlFor="isEditable"
                            >
                              Editable
                            </label>
                          </div>
                          <div className="col-md-4 form-check mt-3">
                            <Field
                              type="checkbox"
                              className={`form-check-input`}
                              name={"isWhatsappSend"}
                              id={`isWhatsappSend`}
                            />
                            <label
                              className="form-check-label  fs-6 text-dark"
                              htmlFor="isWhatsappSend"
                            >
                              Send Whatsapp 
                            </label>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div className="row mt-5">
                  <div className="col-12 col-lg-6 ">
                    <div className="card card-body p-5">
                      <label
                        className="form-check-label fw-bold mb-3 col-12"
                        htmlFor="campaignImage"
                      >
                        Upload Banner Image
                      </label>
                      <input
                        type={"file"}
                        name={"bannerImage"}
                        accept={".jpeg, .jpg"}
                        className="form-control"
                        value={undefined}
                        onChange={(e: any) =>
                          setFieldValue("bannerImage", e.target.files[0])
                        }
                      />
                      <div
                        className="card card-body mt-3"
                        style={{ height: "300px" }}
                      >
                        <img
                          style={{
                            maxHeight: "100%",
                            maxWidth: "100%",
                            objectFit: "contain",
                          }}
                          src={
                            values?.bannerImage
                              ? getImage(values?.bannerImage)
                              : values?.bannerImagePath
                              ? values?.bannerImagePath
                              : defaultImage
                          }
                        />
                      </div>
                    </div>
                  </div>

                  <div className="col-12 col-lg-6 mt-5 mt-lg-0">
                    <div className="card">
                      <div className="fw-bold fs-3 card-header d-flex align-items-center">
                        Publish
                      </div>

                      <div className="card-body p-5">
                        <div className="row mb-3">
                          <label
                            className="form-check-label fw-bold col-12 col-md-3 cursor-pointer fs-5 required col-form-label"
                            htmlFor="campaignName"
                          >
                            Campaign Name
                          </label>
                          <div className="col-12 col-md-9">
                            <Field
                              type="text"
                              className={`form-control form-control-solid form-control ${
                                touched["campaignName"] &&
                                errors["campaignName"] &&
                                "is-invalid inValidBorder"
                              }`}
                              name="campaignName"
                              id="campaignName"
                              placeholder="Campaign Name"
                            />
                            <div className="fv-plugins-message-container">
                              <ErrorMessage
                                name="campaignName"
                                component="div"
                                className="fv-help-block"
                              />
                            </div>
                          </div>
                        </div>

                        <div className="row mb-3">
                          <label
                            className="form-check-label fw-bold col-12 col-md-3 cursor-pointer fs-5 required col-form-label"
                            htmlFor="url"
                          >
                            URL
                          </label>
                          <div className="col-12 col-md-9">
                            <Field
                              type="text"
                              className={`form-control form-control-solid form-control ${
                                touched["url"] &&
                                errors["url"] &&
                                "is-invalid inValidBorder"
                              }`}
                              name="url"
                              id="url"
                              placeholder="URL"
                              value={values?.url}
                              onChange={(e: any) =>
                                setFieldValue("url", slugifyy(e.target.value))
                              }
                            />
                            <div className="fv-plugins-message-container">
                              <ErrorMessage
                                name="url"
                                component="div"
                                className="fv-help-block"
                              />
                            </div>
                          </div>
                        </div>

                        <div className="border border-dashed border-primary rounded p-5 mt-5">
                          <div className="d-flex justify-content-between">
                            <span className="fs-6 text-muted fw-semibold mb-2">
                              Campaign URL :
                            </span>
                            <div
                              className="btn btn-sm btn-primary p-2 d-flex justify-content-center align-items-center"
                              data-tooltip={isTime ? "Copied!" : "copy to clipboard"}
                              onClick={() => copyToClipBoard(`${import.meta.env.VITE_REACT_APP_CAMPAIGN_URL}${values?.url}`)}
                              style={{ cursor: "pointer" }}
                              >
                              {isTime ? (
                                <i className="fa-solid fa-check fs-7 p-0"></i>
                              ) : (
                                <i className="fa-regular fa-copy fs-7 p-0"></i>
                              )}
                            </div>
                          </div>
                          <p className="fs-5 text-dark fw-semibold m-0">
                            {`${import.meta.env.VITE_REACT_APP_CAMPAIGN_URL}${
                              values?.url
                            }`}
                          </p>
                        </div>

                        <div className="d-flex flex-end mt-5">
                          <button type="submit" className="btn btn-primary">
                            {!isSubmitting ? (
                              "Submit"
                            ) : (
                              <LoadingBtn name="Submitting" />
                            )}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Form>
            </div>
          );
        }}
      </Formik>
    </div>
  );
};

const mapStateToProps = (state: any) => {
  return {
    fontListData: state.fontFamilyReducer,
  };
};

const mapDispatchToProps = (dispatch: any) => {
  return {
    getFontDispatch: () => dispatch(getFont()),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(CreateCampaign);
