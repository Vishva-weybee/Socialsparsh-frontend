import { ErrorMessage, Field, Form, Formik } from "formik";
import React, { useEffect, useRef, useState } from "react";
import { connect } from "react-redux";
import { useNavigate, useParams } from "react-router";
import { createNewBotByUser } from "../../../../reducers/botReducers/NewBot/newBotAction";
import { BOT_EDIT, MY_BOT } from "../../../../helpers/RoutesConstant";
import {
  deleteBotByUser,
  getBotName,
} from "../../../../reducers/botReducers/MyBot/myBotactions";
import { InputImage } from "../../../commomComponent/common/InputImage/InputImage";
import { botRelativePath } from "../../../../helpers/relativePath";
import * as Yup from "yup";
import { Title } from "../../../commomComponent/common/Title";
import {
  CANCEL,
  DELETING,
  PLEASE_WAIT,
  SUBMIT,
} from "../../../../helpers/GlobalConstants";
import { customizeShowToastMessageSuccess } from "../../../../helpers/helperFunction";
import { getBotDetailForCreateBot } from "../../../../reducers/botReducers/EditFlow/actions";
import { getBrandInfoAction } from "@src/app/reducers/onBoardingReducers/onboardingAction";
import Loader from "@src/app/components/commomComponent/common/Loader";
import AlertModal from "@src/app/components/commomComponent/common/Modals/AlertModal";
import FixedHeader from "@src/app/components/commomComponent/common/FixedHeader";
import { useAppDispatch, useAppSelector } from "@src/app/hooks/hook";
interface Props {
  craeteNewBot: Function;
  botDetails: any;
  getBotDetailForCreateBot: Function;
  isBotEdit?: boolean;
  cancelFun?: Function;
  className?: string;
  brandInfo: any;
  getBrandInformationDispatch: Function;
  deleteBot: Function;
  myBots: any;
}

interface formObject {
  [key: string]: any;
}

const CreateNewBot: React.FC<Props> = ({
  craeteNewBot,
  botDetails,
  getBotDetailForCreateBot,
  isBotEdit = false,
  cancelFun,
  className,
  brandInfo,
  getBrandInformationDispatch,
  deleteBot,
}) => {
  const navigate = useNavigate();
  const { botId } = useParams();
  const fileRef = useRef<formObject>();

  const [isAlert, setIsAlert] = useState({ isOpen: false, id: 0 });
  const [isLimitExceeded, setIsLimitExceeded] = useState<boolean>(false);
  const [deleteBtn, setDeleteBtn] = useState<HTMLElement | any>(<>Delete</>);

  const dispatch = useAppDispatch();
  const { nameLoading, botName } = useAppSelector(
    (state: any) => state.myBotReducer
  );

  useEffect(() => {
    getBrandInformationDispatch();
  }, []);

  useEffect(() => {
    if (botId && Number(botId) >= 0) {
      getBotDetailForCreateBot(botId);
      dispatch(getBotName(Number(botId)));
    }
  }, [botId]);

  const handleSubmit = async (values: any) => {
    const defaultColor = "#ae02d4";
    // "linear-gradient(90deg, rgba(112,169,255,1) 14%, rgba(106,164,255,1) 28%, rgba(70,198,255,1) 68%, rgba(109,188,255,1) 87%)";
    const formData = new FormData();
    formData.append("Colour", values.colour ? values.colour : defaultColor);
    formData.append("Name", values.name);
    if (typeof values.avatar === "object") {
      formData.append("AvatarImage", values.avatar);
    } else if (typeof values.avatar === "string") {
      formData.append("Avatar", values.avatar);
    }
    if (isBotEdit && botDetails) {
      formData.append("id", botDetails.id);
    }

    await craeteNewBot(
      botId,
      formData,
      (newBotId: any) => {
        if (fileRef.current) {
          fileRef.current.value = "";
        }
        customizeShowToastMessageSuccess(
          isBotEdit ? "Bot Updated Successfully" : "Bot Created Successfully"
        );
        cancelFun && cancelFun();
        if (isBotEdit) {
          navigate(botRelativePath(`${MY_BOT}`));
        } else navigate(`/bot/${BOT_EDIT}/${newBotId}`);
      },
      // if error is about app credit limit then show pop up modal
      (err: any) => {
        if (err.response.data.error.errorCode == 402) setIsLimitExceeded(true);
      }
    );
  };

  const validateInputBox = (value: string | null) => {
    let error;
    if (!value) {
      error = "Bot Icon is required";
    }
    return error;
  };

  const validateFun = Yup.object().shape({
    name: Yup.string()
      .required("Bot Name is required")
      .typeError("Enter Bot Name"),
  });

  if (brandInfo.loading) {
    return <Loader fullScreen />;
  }

  const cancelAlert = () => {
    setIsAlert({ isOpen: false, id: 0 });
  };

  const confirmAlert = async () => {
    if (isAlert.id) {
      setDeleteBtn(DELETING);
      await deleteBot(isAlert.id, () => navigate(`/bot/${MY_BOT}`));
      setIsAlert({ isOpen: false, id: 0 });
    }
  };

  if (nameLoading) return <Loader fullScreen />;

  return (
    <div
      className={`app-container container-xxl ${
        className ? className : ""
      } pt-3 pt-lg-0`}
    >
      <FixedHeader>
        <Title
          titleName={isBotEdit ? `${botName} - Settings` : "Create New Bot"}
          breadcrumbClass="d-none"
        />
      </FixedHeader>
      <div id="kt_account_profile_details" className="card collapse show">
        <Formik
          enableReinitialize
          initialValues={{
            name: isBotEdit
              ? botDetails?.name
              : brandInfo?.res?.data?.companyName,
            avatar: isBotEdit
              ? botDetails?.avatar
              : brandInfo?.res?.data?.companyLogo,
            colour: isBotEdit
              ? botDetails?.colour
              : `#${brandInfo?.res?.data?.brandColor}`,
          }}
          validationSchema={validateFun}
          onSubmit={async (values) => {
            await handleSubmit(values);
          }}
        >
          {({ values, isSubmitting, setFieldValue, touched, errors }) => (
            <Form className="form">
              <div className={`p-md-8 p-5 ${isBotEdit ? "border-top" : ""}`}>
                <fieldset disabled={isSubmitting}>
                  <div className="row mb-6">
                    <label
                      className="col-lg-4 col-form-label fw-bold fs-6 required"
                      htmlFor="botName"
                    >
                      Bot Name
                    </label>
                    <div className="col-lg-8 fv-row">
                      <Field
                        type="text"
                        className={`form-control form-control-lg form-control-solid input-focus-border-line ${
                          touched["name"] &&
                          errors["name"] &&
                          "is-invalid inValidBorder"
                        }`}
                        name="name"
                        placeholder="Bot Name"
                        validate={validateInputBox}
                        id="botName"
                      />
                      <div className="fv-plugins-message-container">
                        <ErrorMessage
                          name="name"
                          component="div"
                          className="fv-help-block"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="row mb-6">
                    <label className="col-lg-4 col-form-label fw-bold fs-6 required">
                      Bot Icon
                    </label>
                    <div className="col-lg-8 fv-row">
                      <InputImage
                        name="avatar"
                        defaultValue={values.avatar}
                        validate={validateInputBox}
                        setFieldValue={setFieldValue}
                        refrence={fileRef}
                        disabled={false}
                      />
                      <div className="fv-plugins-message-container">
                        <ErrorMessage
                          name="avatar"
                          component="div"
                          className="fv-help-block"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="row mb-6">
                    <label
                      className="col-lg-4 col-form-label fw-bold fs-6"
                      htmlFor="botColor"
                    >
                      Theme Color
                    </label>
                    <div className="col-lg-8 fv-row">
                      <Field
                        type="color"
                        className="form-control form-control-lg form-control-solid input-focus-border-line w-100px"
                        name="colour"
                        id="botColor"
                      />
                    </div>
                  </div>
                </fieldset>
              </div>

              <div
                className={`d-flex justify-content-${
                  isBotEdit ? "between" : "end"
                } py-6 px-6 gap-3 border-top`}
              >
                {isBotEdit ? (
                  <button
                    type="reset"
                    className="btn btn-light-danger btn-active-danger"
                    onClick={() => {
                      setIsAlert({ isOpen: true, id: botDetails.id });
                    }}
                  >
                    Delete Bot
                  </button>
                ) : null}
                <div className="d-flex gap-5">
                  <button
                    type="reset"
                    className="btn btn-light btn-active-light-primary"
                    onClick={() => {
                      navigate(`${botRelativePath(MY_BOT)}`);
                      cancelFun && cancelFun();
                    }}
                  >
                    {CANCEL}
                  </button>
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? PLEASE_WAIT : SUBMIT}
                  </button>
                </div>
              </div>
            </Form>
          )}
        </Formik>
      </div>
      {
        <AlertModal
          alertType=""
          titleClass="head3 m-0"
          descClass="text5 m-0"
          align="start p-0"
          alertTitle="Delete bot?"
          alertBody="This bot will be deleted."
          cancelBtn="Cancel"
          confirmBtn={deleteBtn}
          cancelFun={cancelAlert}
          confirmFun={confirmAlert}
          show={isAlert.isOpen}
          onHide={cancelAlert}
          isDelete
        />
      }
      {
        <AlertModal
          alertType=""
          titleClass="head3 m-0"
          descClass="text5 m-0"
          align="start p-0"
          alertTitle="Limit exceeded"
          alertBody="Kindly contact administrator"
          confirmBtn="Ok"
          confirmFun={() => setIsLimitExceeded(false)}
          show={isLimitExceeded}
          onHide={() => setIsLimitExceeded(false)}
        />
      }
    </div>
  );
};

const mapStateToProps = (state: any) => {
  return {
    botDetailsLoading: state.getBotDetailsForCreateBot.loading,
    botDetails: state.getBotDetailsForCreateBot.data,
    botDetailsError: state.getBotDetailsForCreateBot.data,

    brandInfo: state.addBrandInfoReducer,

    myBots: state.myBotReducer.myBots.records,
  };
};

const mapDispatchToProps = (dispatch: any) => {
  return {
    craeteNewBot: (id: any, data: any, callBack?: any, errCallBack?: any) =>
      dispatch(
        createNewBotByUser(
          id,
          data,
          callBack && callBack,
          errCallBack && errCallBack
        )
      ),
    getBotDetailForCreateBot: (id: number) =>
      dispatch(getBotDetailForCreateBot(id)),

    getBrandInformationDispatch: (id?: string) =>
      dispatch(getBrandInfoAction(id && id)),

    deleteBot: (id: any, callback?: Function) =>
      dispatch(deleteBotByUser(id, callback)),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(CreateNewBot);
