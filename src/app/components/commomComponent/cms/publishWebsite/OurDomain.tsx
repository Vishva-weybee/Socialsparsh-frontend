import { ErrorMessage, Field, Form, Formik } from "formik";
import { connect } from "react-redux";
import * as Yup from "yup";
import { useState } from "react";
import {
  addYourDomainAction,
  getYourDomainAction,
  publishSiteAction,
} from "../../../../reducers/cmsReducers/domainDetails/domainAction";
import { useParams } from "react-router";
import { CanvasModal } from "../../../pages/bot/EditBot/EditBotMobileModal/CanvasModal";
import { GetWebLink } from "./GetWebLink";
import { Modal } from "react-bootstrap";
import LoadingModal from "../../common/Modals/LoadingModal";
import {
  showToastMessageFailure,
  showToastMessageSuccess,
} from "@src/app/helpers/helperFunction";
import { getDetailsAction } from "@src/app/reducers/cmsReducers/websiteForm/websiteFormAction";
import { KTSVG } from "@src/_metronic/helpers";
import LoadingBtn from "../../common/LoadingBtn";
import { validateCname } from "@src/app/reducers/cmsReducers/domainDetails/domainService";
import { AxiosError, AxiosResponse } from "axios";
import { useWindowSize } from "@src/_helpers/useWindowSize";
export interface props {
  addYourDomain: Function;
  getYourDomain: Function;
  errorDomainDetails: any;
  loadingDomainDetails: boolean;
  domainDetails: any;
  postRes: any;
  publishSite: Function;
  webUrl: any;
  hosting: boolean;
  getDetails: Function;
}
const OurDomain = ({
  addYourDomain,
  getYourDomain,
  domainDetails,
  postRes,
  publishSite,
  webUrl,
  hosting,
  getDetails,
}: props) => {
  const params = useParams();
  const templateId = params.id;
  const [isLink, setIsLink] = useState<boolean>(false);
  const [validating, setValidating] = useState<boolean>(false);
  const cancelLink = () => setIsLink(false);
  const { isMobile } = useWindowSize();

  const onSubmit = async (values: any) => {
    const updatedValues = {
      ...values,
      isUserDomain: false,
      templateId: templateId,
      id: values.id ? values.id : 0,
    };

    await addYourDomain(
      updatedValues,
      () => {},
      () => {
        handlePublish();
        getDetails();
      }
    );
  };

  const validationSchema = Yup.object().shape({
    domain: Yup.string()
      .required("Domain Name is required")
      .test("validateDomain", "Incorrect domain name format", function (value) {
        var VALIDATE_DOMAIN = /^[^.]+(\.[^.]+)+$/; // One dot and before and after some text
        return VALIDATE_DOMAIN.test(value);
      }),
  });

  const handlePublish = () => {
    publishSite(
      templateId,
      (result: any) => {
        getYourDomain();
        showToastMessageSuccess(
          result.data.message ||
            "Your website has been published. Kindly set given CNAME Records with your domain registrar."
        );
      },
      false
    );
  };

  const handleValidate = () => {
    setValidating(true);
    validateCname()
      .then(({ data }: AxiosResponse) => {
        setValidating(false);
        if (!data.success) {
          showToastMessageFailure(data.message);
        } else {
          showToastMessageSuccess(data.message);
          setIsLink(true);
          getYourDomain();
        }
      })
      .catch((err: AxiosError) => {
        showToastMessageFailure(err?.response?.data?.message);
        setValidating(false);
      });
  };

  return (
    <>
      <Formik
        initialValues={domainDetails}
        onSubmit={onSubmit}
        enableReinitialize
        validationSchema={validationSchema}
      >
        {({ touched, errors, setFieldValue, values }) => {
          return (
            <Form>
              <div className="row mb-6">
                <label className="col-lg-4 col-form-label fw-bold fs-6 required">
                  Domain Name
                </label>
                <div className="col-lg-8 fv-row">
                  <div className="input-group">
                    <div className="input-group-prepend">
                      <div className="input-group-text input-label">
                        https://
                      </div>
                    </div>
                    <Field
                      type="text"
                      name={`domain`}
                      className={`form-control ${
                        touched["domain"] && errors["domain"]
                          ? "is-invalid inValidBorder"
                          : ""
                      }`}
                      placeholder={`yourdomain.com`}
                      onChange={(e: any) =>
                        setFieldValue("domain", e.target.value)
                      }
                      onBlur={() =>
                        setFieldValue("domain", values.domain.toLowerCase())
                      }
                    />
                  </div>
                  <div className="fv-plugins-message-container">
                    <ErrorMessage
                      name={`domain`}
                      component="div"
                      className="fv-help-block"
                    />
                  </div>
                </div>
              </div>
              <div className="d-flex align-items-lg-center justify-content-end my-6">
                <button
                  type={"submit"}
                  className="btn btn-primary"
                  disabled={postRes.loadingOur || hosting}
                >
                  {!domainDetails.isUserDomain ? "Republish" : "Publish"}
                </button>
              </div>
            </Form>
          );
        }}
      </Formik>
      {domainDetails.isHosted && !domainDetails.isUserDomain && (
        <>
          <div className="separator my-2"></div>
          <div className="mt-6">
            <div>
              <div className="mb-4 fs-6 fw-bold">
                Set following CNAME Records with your domain registrar.
              </div>
            </div>
            <div className="bg-light rounded mb-4 row p-3 gx-0">
              <label className="col-lg-6 text-break fw-semibold text-gray-800 fs-6 mb-lg-0 mb-4 p-0">
                <span className="fw-semibold text-gray-400 d-block fs-8 mb-lg-2 mb-1">
                  CNAME Name
                </span>
                {
                  domainDetails?.userDomainCertificate
                    ?.userDomainCertificateValidations?.cName
                }
              </label>
              <div className="col-lg-6 text-break p-0">
                <span className="fw-semibold text-gray-400 d-block fs-8 mb-lg-2 mb-1">
                  CNAME Value
                </span>
                <span className="fw-semibold fs-6 text-gray-800">
                  {
                    domainDetails?.userDomainCertificate
                      ?.userDomainCertificateValidations?.cValue
                  }
                </span>
              </div>
            </div>
            <div className="bg-light mb-6 rounded mb-10 row p-3 gx-0">
              <label className="col-lg-6 text-break fw-semibold text-gray-800 fs-6 mb-lg-0 mb-4 p-0">
                <span className="fw-semibold text-gray-400 d-block fs-8 mb-lg-2 mb-1">
                  CNAME Name
                </span>
                {domainDetails.domain}
              </label>
              <div className="col-lg-6 text-break p-0">
                <span className="fw-semibold fs-6 text-gray-800">
                  <span className="fw-semibold text-gray-400 d-block fs-8 mb-lg-2 mb-1">
                    CNAME Value
                  </span>
                  {domainDetails?.userDistribution?.doaminName}
                </span>
              </div>
            </div>

            {domainDetails?.userDomainCertificate?.status != "ISSUED" &&
              domainDetails?.userDomainCertificate?.status != null && (
                <div className="notice d-flex bg-light-info rounded border-primary border border-dashed align-items-center p-6">
                  <KTSVG
                    path="/media/icons/duotune/general/gen026.svg"
                    className="svg-icon-muted svg-icon-2hx text-primary me-4"
                  />

                  <div className="d-flex flex-stack flex-grow-1 flex-wrap flex-md-nowrap ">
                    <div className="mb-3 mb-md-0 fw-semibold">
                      <div className="text-gray-900 fw-semibold mb-0 fs-lg-4 fs-6">
                        After setting above CNAME records, Click on "Validate"
                        button.
                      </div>
                    </div>

                    <button
                      type={"button"}
                      onClick={handleValidate}
                      className={`btn btn-primary ${isMobile ? "btn-sm" : ""}`}
                      disabled={validating}
                    >
                      {validating ? (
                        <LoadingBtn name="Validating" />
                      ) : (
                        "Validate"
                      )}
                    </button>
                  </div>
                </div>
              )}
          </div>
        </>
      )}

      <LoadingModal
        show={postRes.loadingOur || hosting}
        loadingText="  Publishing Website..."
      />

      <CanvasModal show={isLink} onHide={cancelLink} isButtons={false}>
        <Modal.Header closeButton className="border-0">
          <Modal.Title>
            <div className="d-flex align-items-start flex-column">
              <span className="head4">{`Website Link`}</span>
              <span className="fs-6 fw-semibold text-muted">
                Your website has been published
              </span>
            </div>
          </Modal.Title>
        </Modal.Header>
        <Modal.Body className="pt-0">
          <GetWebLink htmlLink={domainDetails.domainUrl} />
        </Modal.Body>
      </CanvasModal>
    </>
  );
};

const mapStateToProps = (state: any) => {
  return {
    postRes: state.postYourDomainReducer,

    domainDetails: state.getYourDomainReducer.domainDetails,
    loadingDomainDetails: state.getYourDomainReducer.loading,
    errorDomainDetails: state.getYourDomainReducer.error,

    hosting: state.hostWebsiteReducer.loadingOur,
    webUrl: state.hostWebsiteReducer.res,
  };
};

const mapDispatchToProps = (dispatch: any) => {
  return {
    addYourDomain: (data: any, setIsAlertModal: any, callback: Function) =>
      dispatch(
        addYourDomainAction(data, setIsAlertModal, "ourDomain", callback)
      ),
    getYourDomain: () => dispatch(getYourDomainAction()),
    publishSite: (templateId: any, callback: Function, isYourDomain: boolean) =>
      dispatch(publishSiteAction(templateId, callback, isYourDomain)),

    getDetails: () => dispatch(getDetailsAction()),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(OurDomain);
