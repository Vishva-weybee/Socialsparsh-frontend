import { ErrorMessage, Field, Form, Formik } from "formik";
import { connect } from "react-redux";
import {
  addYourDomainAction,
  getYourDomainAction,
  publishSiteAction,
} from "../../../../reducers/cmsReducers/domainDetails/domainAction";
import { lazy, useState } from "react";
import * as Yup from "yup";
import { CANCEL, PLEASE_WAIT } from "../../../../helpers/GlobalConstants";
import { useParams } from "react-router-dom";
import Loader from "../../common/Loader";
import { CanvasModal } from "../../../pages/bot/EditBot/EditBotMobileModal/CanvasModal";
import { Modal } from "react-bootstrap";
import { GetWebLink } from "./GetWebLink";
import LoadingModal from "../../common/Modals/LoadingModal";
import { slugifyy } from "@src/app/helpers/helperFunction";
import { getDetailsAction } from "@src/app/reducers/cmsReducers/websiteForm/websiteFormAction";
const AlertModal = lazy(
  () => import("@components/commomComponent/common/Modals/AlertModal")
);

export interface props {
  addYourDomain: Function;
  getYourDomain: Function;
  errorDomainDetails: any;
  loadingDomainDetails: boolean;
  domainDetails: any;
  postRes: any;
  publishSite: Function;
  hosting: boolean;
  webUrl: any;
  getDetails: Function;
}

const YourDomain: React.FC<props> = ({
  addYourDomain,
  getYourDomain,
  errorDomainDetails,
  loadingDomainDetails,
  domainDetails,
  postRes,
  publishSite,
  hosting,
  webUrl,
  getDetails,
}) => {
  const [isAlertModal, setIsAlertModal] = useState<boolean>(false);
  const [isLink, setIsLink] = useState<boolean>(false);
  const [passwordType, setPasswordType] = useState("password");
  const params = useParams();
  const templateId = params.id;

  const cancelAlert = () => setIsAlertModal(false);
  const confirmAlert = () => {
    handlePublish();
    setIsAlertModal(false);
  };

  const cancelLink = () => setIsLink(false);

  const onSubmit = async (values: any) => {
    const updatedValues = {
      ...values,
      isUserDomain: true,
      templateId: templateId,
      ourDomain: slugifyy(values.domain).replace(/^-+|-+$/g, ""),
    };
    await addYourDomain(
      updatedValues,
      setIsAlertModal,
      (isIndexFileExist: any) => {
        if (!isIndexFileExist) {
          handlePublish();
          getDetails();
        }
      },
      true
    );
  };

  const handlePublish = () => {
    publishSite(
      templateId,
      (result: any) => {
        getYourDomain();
        setIsLink(true);
        setIsAlertModal(false);
      },
      true
    );
  };

  const validationFunc = Yup.object().shape({
    domain: Yup.string()
      .required(`Domain Name is required`)
      .test("validateDomain", "Incorrect domain name format", function (value) {
        var VALIDATE_DOMAIN = /^[^.]+(\.[^.]+)+$/; // One dot and before and after some text
        return VALIDATE_DOMAIN.test(value);
      }),
    ftpUser: Yup.string().required(`FTP User is required`),
    rootFolder: Yup.string().required(`Root Folder is required`),
    ftpPassword: Yup.string().required(`FTP Password is required`),
  });

  const togglePassword = () => {
    if (passwordType === "password") {
      setPasswordType("text");
      return;
    }
    setPasswordType("password");
  };

  return (
    <>
      {loadingDomainDetails ? (
        <Loader />
      ) : (
        <>
          {domainDetails && (
            <Formik
              initialValues={domainDetails}
              onSubmit={onSubmit}
              validationSchema={validationFunc}
              enableReinitialize
            >
              {({ values, setFieldValue, errors, touched }) => (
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
                          className={`form-control  ${
                            touched["domain"] &&
                            errors["domain"] &&
                            "is-invalid inValidBorder"
                          }`}
                          onBlur={() =>
                            setFieldValue(
                              "domain",
                              values?.domain?.toLowerCase()
                            )
                          }
                          placeholder={`yourdomain.com`}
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
                  <div className="row mb-6">
                    <label className="col-lg-4 col-form-label fw-bold fs-6 required">
                      FTP User
                    </label>
                    <div className="col-lg-8 fv-row">
                      <Field
                        type="text"
                        name={`ftpUser`}
                        className={`form-control form-control-lg form-control-solid input-focus-border-line
                      ${
                        touched["ftpUser"] &&
                        errors["ftpUser"] &&
                        "is-invalid inValidBorder"
                      }`}
                        placeholder={`FTP User`}
                      />
                      <div className="fv-plugins-message-container">
                        <ErrorMessage
                          name={`ftpUser`}
                          component="div"
                          className="fv-help-block"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="row mb-6">
                    <label className="col-lg-4 col-form-label fw-bold fs-6 required">
                      FTP Password
                    </label>
                    <div className="col-lg-8 fv-row position-relative">
                      <Field
                        type={passwordType}
                        name={`ftpPassword`}
                        className={`form-control form-control-lg form-control-solid input-focus-border-line  ${
                          touched["ftpPassword"] &&
                          errors["ftpPassword"] &&
                          "is-invalid inValidBorder password-icon"
                        }`}
                        placeholder={`FTP Password`}
                      />
                      <span
                        className="position-absolute"
                        style={{ right: "19px", top: "13px" }}
                        onClick={togglePassword}
                      >
                        {passwordType === "password" ? (
                          <i className="fas fa-eye-slash" />
                        ) : (
                          <i className="fas fa-eye" />
                        )}
                      </span>
                      <div className="fv-plugins-message-container">
                        <ErrorMessage
                          name={`ftpPassword`}
                          component="div"
                          className="fv-help-block"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="row mb-6">
                    <label className="col-lg-4 col-form-label fw-bold fs-6 required">
                      Root Folder
                    </label>
                    <div className="col-lg-8 fv-row">
                      <Field
                        type="text"
                        name={`rootFolder`}
                        className={`form-control form-control-lg form-control-solid input-focus-border-line ${
                          touched["rootFolder"] &&
                          errors["rootFolder"] &&
                          "is-invalid inValidBorder"
                        }`}
                        placeholder={`Root Folder`}
                      />
                      <div className="fv-plugins-message-container">
                        <ErrorMessage
                          name={`rootFolder`}
                          component="div"
                          className="fv-help-block"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="d-flex align-items-center justify-content-end mt-12">
                    <button
                      type="submit"
                      className="btn btn-primary"
                      disabled={postRes.loadingYour}
                    >
                      {domainDetails.isUserDomain ? "Republish" : "Publish"}
                    </button>
                  </div>
                </Form>
              )}
            </Formik>
          )}

          <LoadingModal
            show={postRes.loadingYour || hosting}
            loadingText="  Publishing Website..."
          />
        </>
      )}

      <AlertModal
        alertType=""
        titleClass="head3 m-0"
        descClass="text5 m-0"
        align="start p-0"
        alertTitle={"Overwrite  files?"}
        alertBody={"Do you want to overwrite existing files?"}
        confirmBtn={hosting ? PLEASE_WAIT : "Yes"}
        cancelBtn={CANCEL}
        cancelFun={cancelAlert}
        confirmFun={confirmAlert}
        show={isAlertModal}
        onHide={cancelAlert}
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
    hosting: state.hostWebsiteReducer.loadingYour,
    webUrl: state.hostWebsiteReducer.res,

    domainDetails: state.getYourDomainReducer.domainDetails,
    loadingDomainDetails: state.getYourDomainReducer.loading,
    errorDomainDetails: state.getYourDomainReducer.error,
  };
};

const mapDispatchToProps = (dispatch: any) => {
  return {
    addYourDomain: (data: any, setIsAlertModal: any, callback: Function) =>
      dispatch(
        addYourDomainAction(data, setIsAlertModal, "yourDomain", callback)
      ),
    getYourDomain: () => dispatch(getYourDomainAction()),
    publishSite: (templateId: any, callback: Function, isYourDomain: boolean) =>
      dispatch(publishSiteAction(templateId, callback, isYourDomain)),
    getDetails: () => dispatch(getDetailsAction()),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(YourDomain);
