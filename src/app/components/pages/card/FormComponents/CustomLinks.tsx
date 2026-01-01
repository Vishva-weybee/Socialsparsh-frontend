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
import Select from "react-select";
import { scrollToIframeElem } from "../cardVariables";

interface prop {
  customButton: {
    id: number;
    name: string;
    link: string;
    type: number;
    file: string;
    fileName: null;
    ref: string;
  };
  i: number;
}

const CustomLinks = ({ customButton, i }: prop) => {
  const {
    values,
    setTouched,
    touched,
    setFieldValue,
    setFieldTouched,
  }: FormikState<FormikValues> & FormikHelpers<FormikValues> =
    useFormikContext();

  const onChangeFun = async (event: any, i: number) => {
    const formData = new FormData();
    formData.append("file", event.target.files[0]);
    setFieldValue(`customButtons.${i}.fileName`, event.target.files[0]?.name);

    try {
      const { data } = await axios.post(`${CMS_USER_IMG}?isWeb=false`, formData);

      await setFieldValue(`customButtons.${i}.file`, data.data);
      setFieldValue(`customButtons.${i}.link`, null);
      setFieldValue(`customButtons.${i}.type`, 2);
    } catch (err: any) {}
  };

  const buttonTypes = [
    { label: "Link", value: 1 },
    { label: "File", value: 2 },
  ];

  const onButtonStyleChange = async (value: string) => {
    await setFieldValue(`customButtons.${i}.buttonStyle`, value);
    setTimeout(() => {
      scrollToIframeElem(customButton.ref);
    }, 100);
  };

  return (
    <div>
      <FieldArray
        name={`customButtons`}
        render={({ remove, push }) => (
          <>
            {customButton && (
              <div
                className="position-relative p-3 rounded"
                id={`custom-buttons-${i}`}
              >
                <div className="row mb-5">
                  <label
                    className="col-lg-4 col-form-label fw-bold fs-6 required"
                    htmlFor={`customButtons.${i}.name`}
                  >
                    Button Name
                  </label>
                  <div className="col-lg-8 fv-row">
                    <Field
                      type="text"
                      name={`customButtons.${i}.name`}
                      className={`form-control form-control-lg form-control-solid input-focus-border-line`}
                      placeholder={`Button Name`}
                      onFocus={() => scrollToIframeElem(customButton.ref)}
                      onBlur={() => {}}
                    />
                    <div className="fv-plugins-message-container">
                      <div className="fv-plugins-message-container">
                        <ErrorMessage
                          name={`customButtons.${i}.name`}
                          component="div"
                          className="fv-help-block"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="row mb-5 p-0">
                  <div className="col-md-12 fv-row">
                    <label className=" fs-6 fw-bold mb-2">Button Style</label>

                    <div
                      className="row p-0"
                      role="group"
                      aria-labelledby="my-radio-group"
                    >
                      <div className="col-md-3 col-12 mb-md-0 mb-3">
                        <div className="form-check form-check-custom form-check-solid">
                          <Field
                            type="radio"
                            className="form-check-input cursor-pointer"
                            name={`customButtons.${i}.buttonStyle`}
                            id="rounded"
                            value={"1"}
                            onChange={async () => onButtonStyleChange("1")}
                          />
                          <label
                            className="form-check-label fw-bold cursor-pointer"
                            htmlFor="rounded"
                          >
                            Round
                          </label>
                        </div>
                      </div>
                      <div className="col-md-3 col-12 mb-md-0 mb-3">
                        <div className="form-check form-check-custom form-check-solid">
                          <Field
                            type="radio"
                            className="form-check-input cursor-pointer"
                            name={`customButtons.${i}.buttonStyle`}
                            id="squared"
                            value={"2"}
                            onChange={async () => onButtonStyleChange("2")}
                          />
                          <label
                            className="form-check-label fw-bold cursor-pointer"
                            htmlFor="squared"
                          >
                            Square
                          </label>
                        </div>
                      </div>
                      <div className="col-md-3 col-12 mb-md-0 mb-3">
                        <div className="form-check form-check-custom form-check-solid">
                          <Field
                            type="radio"
                            className="form-check-input cursor-pointer"
                            name={`customButtons.${i}.buttonStyle`}
                            id="outline-rounded"
                            value={"3"}
                            onChange={async () => onButtonStyleChange("3")}
                          />
                          <label
                            className="form-check-label fw-bold cursor-pointer"
                            htmlFor="outline-rounded"
                          >
                            Outline Round
                          </label>
                        </div>
                      </div>
                      <div className="col-md-3 col-12 mb-md-0 mb-3">
                        <div className="form-check form-check-custom form-check-solid">
                          <Field
                            type="radio"
                            className="form-check-input cursor-pointer"
                            name={`customButtons.${i}.buttonStyle`}
                            id="outline-squared"
                            value={"4"}
                            onChange={async () => onButtonStyleChange("4")}
                          />
                          <label
                            className="form-check-label fw-bold cursor-pointer"
                            htmlFor="outline-squared"
                          >
                            Outline Square
                          </label>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="row">
                  <div className="col-lg-6">
                    <div>
                      <Select
                        options={buttonTypes}
                        defaultValue={buttonTypes.find(
                          (x: any) => x.value == customButton.type
                        )}
                        placeholder={"Button Type"}
                        onChange={async (selected: any) => {
                          await setFieldValue(
                            `customButtons.${i}.type`,
                            selected.value
                          );

                          setFieldTouched(`customButtons.${i}.file`, false);
                          setFieldTouched(`customButtons.${i}.link`, false);
                          if (selected.value == 1) {
                            setFieldValue(`customButtons.${i}.file`, "");
                            setFieldValue(`customButtons.${i}.fileName`, null);
                          } else {
                            setFieldValue(`customButtons.${i}.link`, "");
                          }

                          setTimeout(() => {
                            scrollToIframeElem(customButton.ref);
                          }, 100);
                        }}
                        styles={{
                          control: (baseStyles, state) => ({
                            ...baseStyles,
                            height: "43px",
                          }),
                        }}
                      />
                      <div className="fv-plugins-message-container">
                        <ErrorMessage
                          name={`customButtons.${i}.type`}
                          component="div"
                          className="fv-help-block"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="col-lg-6 ">
                    <>
                      {customButton.type == 1 && (
                        <>
                          <Field
                            type="text"
                            name={`customButtons.${i}.link`}
                            onChange={(e: any) => {
                              setFieldValue(
                                `customButtons.${i}.link`,
                                e.target.value
                              );
                            }}
                            className={`form-control form-control-lg form-control-solid input-focus-border-line`}
                            placeholder={`Link`}
                            onFocus={() => scrollToIframeElem(customButton.ref)}
                            onBlur={() => {}}
                          />
                          <div className="fv-plugins-message-container">
                            <ErrorMessage
                              name={`customButtons.${i}.link`}
                              component="div"
                              className="fv-help-block"
                            />
                          </div>
                        </>
                      )}
                      {customButton.type == 2 && (
                        <>
                          {!customButton.fileName ? (
                            <>
                              <Field
                                hidden
                                onChange={(e: any) => onChangeFun(e, i)}
                                type="file"
                                name={`customButtons.${i}.file`}
                                id={`CustomLink-${i}`}
                                accept="application/pdf"
                              />

                              <label
                                id={`customButtons.${i}.file`}
                                htmlFor={`CustomLink-${i}`}
                                className="btn btn-light-twitter btn-active-light-primary col-12"
                                onClick={() =>
                                  scrollToIframeElem(customButton.ref)
                                }
                              >
                                <i className="fas fa-upload" />
                                Upload File
                              </label>
                              <div className="fv-plugins-message-container">
                                <ErrorMessage
                                  name={`customButtons.${i}.file`}
                                  component="div"
                                  className="fv-help-block"
                                />
                              </div>
                            </>
                          ) : (
                            <>
                              <div className="d-flex gap-3 align-items-center justify-content-between p-3 border bg-light rounded-2">
                                <div className="fs-6 fw-semibold text-dark text-hover-primary upload-file-name text-truncate  ">
                                  {values.customButtons[i].fileName}
                                </div>
                                <button
                                  className="btn p-0"
                                  onClick={() => {
                                    setFieldValue(
                                      `customButtons.${i}.fileName`,
                                      null
                                    );
                                    setFieldValue(
                                      `customButtons.${i}.file`,
                                      null
                                    );
                                  }}
                                  onFocus={() =>
                                    scrollToIframeElem(customButton.ref)
                                  }
                                >
                                  <i className="text-hover-primary fa fa-solid fa-trash fs-6"></i>
                                </button>
                              </div>
                            </>
                          )}
                        </>
                      )}
                    </>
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

export default CustomLinks;
