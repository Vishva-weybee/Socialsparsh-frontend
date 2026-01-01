import axios from "axios";
import { useEffect, useRef, useState } from "react";
import OverlayTrigger from "react-bootstrap/OverlayTrigger";
import Popover from "react-bootstrap/Popover";
import Button from "react-bootstrap/Button";
//custom imports
import {
  GENERATE_BUSINESS_DATA,
  GENERATE_DATA,
  GENERATE_KEYWORDS,
  GENERATE_WEB_UPDATE,
} from "@helpers/config";
import { Field, Formik } from "formik";
import { Modal } from "react-bootstrap";
import Form from "react-bootstrap/Form";
import { useAppDispatch } from "@src/app/hooks/hook";
import { customizeShowToastMessageError } from "@src/app/helpers/helperFunction";
import { useFormikContext } from "formik";
import loader from "@assets/images/loading.gif";
import TextArea from "./TextArea";
import Loader from "./Loader";
import "animate.css";
import { startCase } from "lodash";

type Fields = {
  name: string;
  type: string;
  placeholder: string;
  rows?: number;
};
type Props = {
  field?: Fields[];
  callback: Function;
  dataLossConfirm: boolean;
  style: any;
  data: any;
  previewEdit?: boolean;
  validateCallback?: Function;
  isValidationNeeded?: boolean;
  dataUrl?: string;
  isLoading?: boolean;
  fieldName?: string;
  targetId?: string;
  isSocial?: boolean;
};

function Ai({
  field,
  callback,
  dataLossConfirm,
  style,
  data,
  previewEdit,
  validateCallback,
  isValidationNeeded,
  dataUrl,
  isLoading,
  targetId,
  isSocial,
}: Props) {
  const targetElement = document.getElementById(targetId || "web_about");
  const [show, setShow] = useState(false);
  const [apiLoading, setApiLoading] = useState(isLoading || false);
  const [isContentLoading, setIsContentLoading] = useState(false);
  const [typedText, setTypedText] = useState("");
  const [confirmReset, setConfirmReset] = useState(false);
  const [modalShow, setModalShow] = useState(false);
  const [previewText, setPreviewText] = useState("");
  const dispatch = useAppDispatch();
  let tries = 0;
  const modalBodyRef = useRef<HTMLDivElement | null>(null);
  const parent = useFormikContext();
  const [intervalId, setIntervalId] = useState<NodeJS.Timeout | null>(null);

  const callAi = async (
    setFieldValue: Function = () => {},
    aiformData: any = undefined
  ) => {
    let Error = false;
    setApiLoading(false);
    tries = tries + 1;
    if (!isContentLoading) {
      previewEdit ? setFieldValue("") : callback("", []);
      setApiLoading(true);
      setShow(false);
      await axios
        .post(dataUrl || GENERATE_BUSINESS_DATA, aiformData || data)
        .then((res) => {
          try {
            const aiRes = res.data.data;

            setApiLoading(false);
            if (aiRes?.keywords) {
              let keywords = aiRes?.keywords;
              if (dataUrl === GENERATE_KEYWORDS) {
                keywords = aiRes?.keywords.filter(
                  (item: string) => !data.p_keywords.split(", ").includes(item)
                );
              }
              callback("", keywords).then((res: any) => {
                setIsContentLoading(false);
              });
            } else {
              setIsContentLoading(true);
              handleDescription(aiRes.content);
            }
            if (aiRes?.meta_keywords) {
              callback("", aiRes?.meta_keywords.join(", "));
            }
          } catch (error) {
            if (tries <= 3) {
              callAi(setFieldValue, aiformData);
            } else if (tries >= 3) {
              Error = true;
            }
          }
        })
        .catch((err) => {
          console.log("🚀 ~ file: Ai.tsx:143 ~ err:", err);
          Error = true;
        })
        .finally(() => {});
    }
    if (Error) {
      setModalShow(false);
      setShow(false);
      setIsContentLoading(false);
      setApiLoading(false);
      dispatch(
        customizeShowToastMessageError(
          "There is some issues with AI. Please try after sometime."
        )
      );
    }
  };

  const handleDescription = (e: string) => {
    callback("" , [] , e)
    previewEdit ? setPreviewText("") : callback("", []);
    setTypedText(e);
  };

  const handleClick = () => {
    dataUrl === GENERATE_KEYWORDS &&
      parent.setFieldValue("brandInfo.keywords", []);

    if (!isContentLoading && !apiLoading) {
      if (isValidationNeeded) {
        validateCallback && validateCallback();
        return;
      }
      if (dataLossConfirm) {
        setConfirmReset(true);
        setShow(!show);
      } else {
        setConfirmReset(false);
        if (field && field?.length > 0) {
          setShow(!show);
        } else {
          callAi();
        }
      }
    }
  };

  const hideConfirmation = async () => {
    await setShow(false);
    await setConfirmReset(false);
    await setShow(true);
  };

  const initialValues: any = { preview: previewText };
  field &&
    field.length > 0 &&
    field.forEach((item) => {
      initialValues[item.name] = "";
    });

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    // add non-null assertion operator
    if (isContentLoading && typedText !== "") {
      let index = 0;
      interval = setInterval(() => {
        const tempText = typedText.slice(0, index);
        if (!previewEdit) {
          callback(tempText);
        }
        if (index === typedText.length) {
          setIsContentLoading(false);
          if (interval) clearInterval(interval);
        }
        if (modalBodyRef.current) {
          modalBodyRef.current.scrollTop = modalBodyRef.current.scrollHeight;
        }
        if (targetElement) {
          targetElement.innerHTML = tempText;
        } else {
          setPreviewText(tempText);
        }
        index++;
      }, 15);

      setIntervalId(interval);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isContentLoading, modalBodyRef, typedText]);

  const handleStop = () => {
    if (intervalId) {
      clearInterval(intervalId);
    }
  };
  return (
    <>
      <Formik
        enableReinitialize
        initialValues={initialValues}
        onSubmit={async (values, { setFieldValue }) => {
          setShow(false);
          previewEdit && setModalShow(true);
          callAi(setFieldValue, { ...data, ...values });
        }}
      >
        {({
          values,
          handleChange,
          handleSubmit,
          submitForm,
          setFieldValue,
        }) => {
          return (
            <div>
              <OverlayTrigger
                trigger="click"
                placement="left-end"
                overlay={
                  <Popover id="popover-basic" style={{ width: "100%" }}>
                    <Popover.Header className="d-flex justify-content-between">
                      <span className="card-label fw-bold fs-6 ">
                        {confirmReset ? "Confirmation" : "Add More Details"}
                      </span>
                      <button
                        type="button"
                        className="btn-close align-self-center"
                        aria-label="Close"
                        onClick={() => setShow(false)}
                      ></button>
                    </Popover.Header>

                    <Popover.Body>
                      {!confirmReset && field && field.length > 0 && (
                        <>
                          {field.map((item, index) => (
                            <div
                              className="input-group input-group-sm mb-3"
                              key={index}
                            >
                              <Field
                                autoFocus={index === 0}
                                as={item.type}
                                className={`form-control form-control-lg form-control-solid input-focus-border-line`}
                                name={item.name}
                                placeholder={item.placeholder}
                                rows={
                                  item.type === "textarea" ? item.rows : null
                                }
                                style={{
                                  resize:
                                    item.type === "textarea" ? "none" : "auto",
                                }}
                                value={values[item.name]}
                              />
                            </div>
                          ))}
                        </>
                      )}
                      {!confirmReset && (
                        <div className="d-flex justify-content-end gap-2">
                          <Button className="btn-sm mt-3 " onClick={submitForm}>
                            {"Generate"}
                          </Button>
                        </div>
                      )}

                      {confirmReset && (
                        <>
                          Do you want to replace existing data for this field?
                        </>
                      )}
                      {confirmReset && (
                        <div className="d-flex justify-content-end gap-2">
                          <button
                            className="btn-sm mt-3 btn-secondary btn btn-light btn-active-light-primary"
                            onClick={() => {
                              setShow(!show);
                            }}
                          >
                            No
                          </button>

                          <Button
                            className="btn-sm mt-3 "
                            onClick={() => {
                              if (field && field.length > 0) {
                                hideConfirmation();
                                setFieldValue("preview", "");
                              } else {
                                callAi();
                              }
                            }}
                          >
                            Yes
                          </Button>
                        </div>
                      )}
                    </Popover.Body>
                  </Popover>
                }
                containerPadding={120}
                show={show}
              >
                {!isContentLoading ? (
                  <img
                    src={
                      apiLoading && !previewEdit
                        ? loader
                        : `/media/others/ai.svg`
                    }
                    className={`${
                      apiLoading && !previewEdit
                        ? "w-50px h-30px overlay overlay-block"
                        : "w-50px h-40px cursor-pointer"
                    } m-2 animate__animated animate__bounceIn`}
                    alt="AI Button"
                    style={style}
                    onClick={handleClick}
                  />
                ) : (
                  <></>
                )}
              </OverlayTrigger>

              <Modal
                show={modalShow}
                onHide={() =>
                  !apiLoading && !isContentLoading && setModalShow(false)
                }
                size="lg"
                aria-labelledby="contained-modal-title-vcenter"
                centered
                onBackdropClick={() => {}}
                scrollable={true}
                backdrop="static"
                className={modalShow ? "modal-open" : ""}
              >
                <Modal.Header closeButton={!apiLoading && !isContentLoading}>
                  <Modal.Title>Content Preview</Modal.Title>
                </Modal.Header>
                <Modal.Body
                  ref={modalBodyRef}
                  style={{
                    height: "80vh",
                    padding: "1rem",
                  }}
                >
                  <Form.Group
                    style={{
                      display: !apiLoading ? "flex" : "none",
                      minHeight: "100%",
                    }}
                  >
                    <TextArea
                      placeholder={apiLoading ? "Generating Content..." : ""}
                      id="web_about"
                      name="preview"
                      // onChange={handleChange}
                      style={{
                        minHeight: "70vh",
                      }}
                    />
                  </Form.Group>

                  {apiLoading && (
                    <Loader fullScreen style={{ minHeight: "73vh" }} />
                  )}
                </Modal.Body>
                <Modal.Footer>
                  {isContentLoading && (
                    <button
                      className="btn-sm btn btn-light btn-active-light-primary"
                      onClick={() => {
                        handleStop();
                        setIsContentLoading(false);
                      }}
                    >
                      Stop
                    </button>
                  )}
                  {!apiLoading && !isContentLoading && (
                    <button
                      className="btn-sm btn btn-light btn-active-light-primary"
                      onClick={() => {
                        // setConfirmReset(true);
                        setShow(true);
                        setPreviewText("");
                        setModalShow(false);
                      }}
                    >
                      Regenerate
                    </button>
                  )}
                  {!apiLoading && !isContentLoading && (
                    <Button
                      className="btn-sm"
                      onClick={() => {
                        callback(targetElement?.innerHTML);
                        setModalShow(false);
                        setPreviewText("");
                      }}
                    >
                      Add
                    </Button>
                  )}
                </Modal.Footer>
              </Modal>
            </div>
          );
        }}
      </Formik>
    </>
  );
}

export default Ai;
