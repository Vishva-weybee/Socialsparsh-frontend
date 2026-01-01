import { ErrorMessage, Field, Formik, Form } from "formik";
import { Dispatch, useEffect, useMemo, useState } from "react";
import { useLocation, useParams } from "react-router-dom";
import * as Yup from "yup";
import { PLEASE_WAIT } from "../../../../helpers/GlobalConstants";
import { connect, useDispatch } from "react-redux";
import {
  deleteRegisteredBotWhatsAppDetailsAction,
  getRegisteredBotWhatsAppDetailsAction,
  registerBotToWhatsAppAction,
} from "../../../../reducers/botReducers/EditFlow/actions";
import { CodeBlock } from "@src/_metronic/partials";
import { showToastMessageSuccess } from "@src/app/helpers/helperFunction";

interface formObject {
  [key: string]: any;
}

const WHATSAPP_WEBHOOK = `${
  import.meta.env.VITE_REACT_APP_BASE_URL
}Webhook/whatsapp_webhook`;
const WHATSAPP_TOKEN = "SocialSparshWhatsApp";

const WhatsAppInstallGuide = (props: any) => {
  const {
    whatsAppDetailsLoading,
    whatsAppDetails,
    deletewhatsAppDetailsLoading,
    registerBotToWhatsAppLoading,
  } = props;

  const [isFormSubmited, setIsFormSubmited] = useState(true);
  const [form, setForm] = useState<formObject>({
    businessId: "",
    PhNoId: "",
    waToken: "",
    autoStart: true,
    autoStartExcludeKeywords: "",
  });

  const isRegistered = useMemo(
    () => whatsAppDetails && Object.keys(whatsAppDetails).length > 0,
    [whatsAppDetails]
  );
  const { state } = useLocation();
  const { botId }: any = useParams();

  const dispatch: Dispatch<any> = useDispatch();

  // Use botId from URL params, fallback to location state
  const activeBotId = botId || state?.botId;

  useEffect(() => {
    if (activeBotId) {
      dispatch(getRegisteredBotWhatsAppDetailsAction(activeBotId));
    }
  }, [activeBotId]);

  useEffect(() => {
    if (whatsAppDetails) {
      const keywordsArray = whatsAppDetails.autoStartExcludeKeywords 
        ? JSON.parse(whatsAppDetails.autoStartExcludeKeywords)
        : [];
      const data = {
        waToken: whatsAppDetails.waToken,
        businessId: whatsAppDetails.businessId,
        PhNoId: whatsAppDetails.phNoId || "",
        autoStart: whatsAppDetails.autoStart ?? true,
        autoStartExcludeKeywords: keywordsArray.join(', '),
      };
      setForm(data);
    } else {
      setForm({
        businessId: "",
        PhNoId: "",
        waToken: "",
        autoStart: true,
        autoStartExcludeKeywords: "",
      });
    }
  }, [whatsAppDetails]);

  const afteFormSubmited = () => {
    setIsFormSubmited(!isFormSubmited);
    dispatch(getRegisteredBotWhatsAppDetailsAction(activeBotId));
  };

  const handleSubmit = async (values: any, resetForm: Function) => {
    // Parse comma-separated keywords string into array
    const keywordsArray = values.autoStartExcludeKeywords
      ? values.autoStartExcludeKeywords
          .split(',')
          .map((k: string) => k.trim())
          .filter((k: string) => k !== '')
      : [];
    
    const payload = {
      ...values,
      chatBotId: activeBotId,
      autoStart: values.autoStart,
      autoStartExcludeKeywords: JSON.stringify(keywordsArray),
    };
    dispatch(registerBotToWhatsAppAction(payload, afteFormSubmited));
  };

  const handleDiconnectBotFromWhatsApp = () => {
    dispatch(
      deleteRegisteredBotWhatsAppDetailsAction(activeBotId, afteFormSubmited)
    );
  };

  const validateInputBox = (value: string | null) => {
    let error;
    if (!value) {
      error = "Required";
    }
    return error;
  };

  const validateFun = Yup.object().shape({
    businessId: Yup.string().trim().required("Business Account Id is required"),
    waToken: Yup.string().trim().required("Whatsapp Token is required"),
    PhNoId: Yup.string().trim().required("Phone Number Id is required"),
  });

  return (
    <div className="app-containers">
      <div className="steps">
        <div className="d-flex justify-content-center align-items-start gap-5 ">
          <div className="w-100">
            <div className="">
              <Formik
                enableReinitialize
                initialValues={{ ...form }}
                validationSchema={validateFun}
                onSubmit={async (values: any, { resetForm }) => {
                  await handleSubmit(values, resetForm);
                }}
              >
                {({ touched, errors, values, setFieldValue }) => (
                  <Form className="form">
                    <div className={`card-body p-0`}>
                      <div className="row mb-6">
                        <label className="col-lg-4 col-form-label fw-bold fs-6 required">
                        Business Account Id
                        </label>
                        <div className="col-lg-8 fv-row">
                          <Field
                            type="text"
                            className={`form-control form-control-lg form-control-solid input-focus-border-line ${
                              touched["businessId"] &&
                              errors["businessId"] &&
                              "is-invalid inValidBorder"
                            }`}
                            name="businessId"
                            placeholder="Enter Business Account Id"
                            validate={validateInputBox}
                          />
                          <ErrorMessage
                            name="businessId"
                            component="div"
                            className="errorMsg"
                          />
                        </div>
                      </div>
                      <div className="row mb-6">
                        <label className="col-lg-4 col-form-label fw-bold fs-6 required">
                          Phone Number Id
                        </label>
                        <div className="col-lg-8 fv-row">
                          <Field
                            type="text"
                            className={`form-control form-control-lg form-control-solid input-focus-border-line ${touched["PhNoId"] &&
                              errors["PhNoId"] &&
                              "is-invalid inValidBorder"
                              }`}
                            name="PhNoId"
                            placeholder="Enter Phone Number Id"
                            validate={validateInputBox}
                          />
                          <ErrorMessage
                            name="PhNoId"
                            component="div"
                            className="errorMsg"
                          />
                        </div>
                      </div>
                      <div className="row mb-6">
                        <label className="col-lg-4 col-form-label fw-bold fs-6 required">
                          Whatsapp Token
                        </label>
                        <div className="col-lg-8 fv-row">
                          <Field
                            type="text"
                            className={`form-control form-control-lg form-control-solid input-focus-border-line ${
                              touched["waToken"] &&
                              errors["waToken"] &&
                              "is-invalid inValidBorder"
                            }`}
                            name="waToken"
                            placeholder="Enter Whatsapp Token"
                            validate={validateInputBox}
                          />
                          <ErrorMessage
                            name="waToken"
                            component="div"
                            className="errorMsg"
                          />
                        </div>
                      </div>

                      {isRegistered && (
                        <>
                          <div className="separator separator-dashed border-secondary my-6"></div>
                          
                          <div className="row mb-6">
                            <label className="col-lg-4 col-form-label fw-bold fs-6">
                              Auto Start
                            </label>
                            <div className="col-lg-8 fv-row d-flex align-items-center">
                              <div className="form-check form-switch form-check-custom form-check-solid">
                                <Field
                                  type="checkbox"
                                  className="form-check-input"
                                  name="autoStart"
                                  id="autoStart"
                                  checked={values.autoStart}
                                  onChange={(e: any) => {
                                    setFieldValue("autoStart", e.target.checked);
                                  }}
                                />
                                <label className="form-check-label ms-2" htmlFor="autoStart">
                                  {values.autoStart ? "On" : "Off"}
                                </label>
                              </div>
                              <span className="text-muted ms-3 fs-7">
                                When Off, bot will not auto-start on user messages
                              </span>
                            </div>
                          </div>

                          <div className="row mb-6">
                            <label className="col-lg-4 col-form-label fw-bold fs-6">
                              Auto Start Exclude Keywords
                            </label>
                            <div className="col-lg-8 fv-row">
                              <Field
                                type="text"
                                className="form-control form-control-sm"
                                name="autoStartExcludeKeywords"
                                placeholder="Enter comma-separated keywords (e.g., stop, opt out, cancel)"
                              />
                              <div className="text-muted mt-2 fs-7">
                                <i className="bi bi-info-circle me-1"></i>
                                Bot will not auto-start when users send these keywords. Separate keywords with commas.
                              </div>
                            </div>
                          </div>
                        </>
                      )}
                    </div>

                    <div className={`d-flex justify-content-between p-0 gap-3`}>
                      {isRegistered ? (
                        <>
                          <button
                            type="button"
                            className="btn btn-sm btn-danger"
                            onClick={handleDiconnectBotFromWhatsApp}
                            disabled={deletewhatsAppDetailsLoading}
                          >
                            {deletewhatsAppDetailsLoading
                              ? PLEASE_WAIT
                              : "Disconnect"}
                          </button>
                          <button
                            type="submit"
                            className="btn btn-sm btn-primary"
                            disabled={registerBotToWhatsAppLoading}
                          >
                            {registerBotToWhatsAppLoading
                              ? PLEASE_WAIT
                              : "Update"}
                          </button>
                        </>
                      ) : (
                        <button
                          type="submit"
                          className="btn btn-sm btn-primary"
                          disabled={
                            whatsAppDetailsLoading ||
                            registerBotToWhatsAppLoading ||
                            deletewhatsAppDetailsLoading
                          }
                        >
                          {registerBotToWhatsAppLoading
                            ? PLEASE_WAIT
                            : "Connect"}
                        </button>
                      )}
                    </div>
                  </Form>
                )}
              </Formik>
            </div>
            {isRegistered && (
              <>
                <div className="separator separator-dashed border-secondary mt-10 mb-5"></div>
                <div>
                  <div className="mb-4">
                    <label className="form-label fw-bold fs-6">Callback URL :</label>
                    <div className="position-relative">
                      <div className="p-4 pe-15 bg-dark rounded">
                        <span className="text-warning" style={{ wordBreak: 'break-all' }}>
                          {WHATSAPP_WEBHOOK}
                        </span>
                      </div>
                      <button
                        type="button"
                        className="btn btn-icon btn-sm btn-light position-absolute top-0 end-0 m-2"
                        onClick={() => {
                          navigator.clipboard.writeText(WHATSAPP_WEBHOOK);
                          showToastMessageSuccess('Callback URL copied to clipboard');
                        }}
                        title="Copy URL"
                      >
                        <i className="far fa-copy fs-7"></i>
                      </button>
                    </div>
                  </div>
                  
                  <div className="mb-4">
                    <label className="form-label fw-bold fs-6">Verify token :</label>
                    <div className="position-relative">
                      <div className="p-4 pe-15 bg-dark rounded">
                        <span className="text-warning">{WHATSAPP_TOKEN}</span>
                      </div>
                      <button
                        type="button"
                        className="btn btn-icon btn-sm btn-light position-absolute top-0 end-0 m-2"
                        onClick={() => {
                          navigator.clipboard.writeText(WHATSAPP_TOKEN);
                          showToastMessageSuccess('Verify token copied to clipboard');
                        }}
                        title="Copy Token"
                      >
                        <i className="far fa-copy fs-7"></i>
                      </button>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const mapStateToProps = (state: any) => {
  return {
    whatsAppDetails: state.getRegisterWhatsAppBot.data?.records,
    whatsAppDetailsLoading: state.getRegisterWhatsAppBot.loading,
    whatsAppDetailsErorr: state.getRegisterWhatsAppBot.error,
    registerBotToWhatsAppLoading: state.registeBotToWhatsApp.loading,
    deletewhatsAppDetailsLoading: state.deleteRegisterWhatsAppBot.loading,
  };
};

export default connect(mapStateToProps, null)(WhatsAppInstallGuide);
