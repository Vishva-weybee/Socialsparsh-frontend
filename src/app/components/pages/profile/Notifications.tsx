import {
  getNotificationAction,
  updateNotificationAction,
} from "@src/app/reducers/notificationReducer/notificationAction";
import { ErrorMessage, Field, Form, Formik } from "formik";
import { Fragment, useEffect, useState } from "react";
import { connect } from "react-redux";
import Loader from "../../commomComponent/common/Loader";
import { PLEASE_WAIT } from "@src/app/helpers/GlobalConstants";
import { appsNotification } from "@src/app/helpers/variables/notifications";
import { useParams } from "react-router";
import * as Yup from "yup";
import { NoDataFound } from "../../commomComponent/common/NoDataFound";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/bootstrap.css";
import NotificationSettings from "./NotificationSettings";
import clsx from "clsx";
import { countryCodes } from "@src/app/helpers/globalVariables";
import { showToastMessageFailure } from "@src/app/helpers/helperFunction";
import { KTSVG } from "@src/_metronic/helpers/components/KTSVG";

interface props {
  getNotification: Function;
  updateNotification: Function;
  settings: any;
  loading: boolean;
  updating: boolean;
}

export interface initialProps {
  postUpcommingFestivals: boolean;
  postUpcommingFestivalsNumber: number;
  webContactUs: boolean;
  webContactUsNumber: number;
  webNewsLetter: boolean;
  webNewsLetterNumber: number;
  botLead: boolean;
  botLeadNumber: number;
  id: number;
}

const Notifications = ({
  updateNotification,
  getNotification,
  loading,
  updating,
  settings,
}: props) => {
  const [showEdit, setShowEdit] = useState<boolean>(false);
  const [invalid, setInvalid] = useState();
  const { id } = useParams();
  const hasApps =
    settings?.data &&
    appsNotification.findIndex((x) => settings?.data[x.checked] !== null) == -1
      ? false
      : true;

  useEffect(() => {
    if (id) {
      getNotification(id);
    } else {
      getNotification();
    }
  }, [id]);

  const callback = () => {
    setShowEdit(false);
    getNotification(id && id);
  };

  const onSubmit = (values: any) => {
    if (id) {
      updateNotification({ ...values, userid: id }, callback);
    } else {
      updateNotification(values, callback, ({ data, message }: any) => {
        setInvalid(data);
        showToastMessageFailure(message);
      });
    }
  };

  function validate(checked: any, value: string | undefined) {
    if (checked == null) {
      return true;
    } else {
      if (checked && !value) {
        return false;
      } else {
        return true;
      }
    }
  }

  const validationSchema = Yup.object().shape({
    postUpcommingFestivalsNumber: Yup.string().test(
      "test",
      "Mobile Number is required",
      function (value) {
        return validate(this.parent.postUpcommingFestivals, value);
      }
    ),
    webContactUsNumber: Yup.string().test(
      "test",
      "Mobile Number is required",
      function (value) {
        return validate(this.parent.webContactUs, value);
      }
    ),
    webNewsLetterNumber: Yup.string().test(
      "test",
      "Mobile Number is required",
      function (value) {
        return validate(this.parent.webNewsLetter, value);
      }
    ),
    botLeadNumber: Yup.string().test(
      "test",
      "Mobile Number is required",
      function (value) {
        return validate(this.parent.botLead, value);
      }
    ),
  });

  const phoneInputStyle = {
    width: "100%",
    padding: "0.7rem 0.75rem 0.7rem 60px",
    border: `1px solid var(--kt-input-border-color)`,
    color: "var(--kt-input-color)",
    fontSize: "1.1rem",
    fontFamily: `var(--bs-body-font-family)`,
  };

  return (
    <div className={`card mt-0 mt-sm-5  ${id ? "mb-10" : ""}`}>
      <div className="card-header align-items-center px-5">
        <div className="card-title m-0">
          <h3 className="fw-bold m-0">Notifications</h3>
        </div>

        {!showEdit && hasApps && (
           <div className="btn btn-primary" onClick={() => setShowEdit(true)}>
           Edit 
         </div>
        )}
      </div>

      <div className="card-body p-5">
        {loading ? (
          <Loader />
        ) : (
          <>
            {showEdit ? (
              <>
                <Formik
                  enableReinitialize
                  initialValues={{
                    postUpcommingFestivals:
                      settings?.data?.postUpcommingFestivals,
                    postUpcommingFestivalsNumber:
                      settings?.data?.postUpcommingFestivalsNumber,
                    webContactUs: settings?.data?.webContactUs,
                    webContactUsNumber: settings?.data?.webContactUsNumber,
                    webNewsLetter: settings?.data?.webNewsLetter,
                    webNewsLetterNumber: settings?.data?.webNewsLetterNumber,
                    botLead: settings?.data?.botLead,
                    botLeadNumber: settings?.data?.botLeadNumber,
                    id: settings?.data?.id,
                  }}
                  validationSchema={validationSchema}
                  onSubmit={onSubmit}
                >
                  {({ values, setFieldValue }) => {
                    return (
                      <Form>
                        {appsNotification.map((item, i) => {
                          if (
                            values[item.checked as keyof initialProps] !== null
                          )
                            return (
                              <Fragment key={i}>
                                <div className="d-flex flex-stack justify-content-between h-50px">
                                  <div className="d-flex flex-sm-row flex-column justify-content-between">
                                    <div className="d-flex justify-content-start align-items-center">
                                      <img
                                        src={`/media/appIcons/${item.app}.svg`}
                                        className="w-30px me-sm-6 me-3"
                                        alt={item.app}
                                      />

                                      <div>
                                        <span className="fs-5 text-dark fw-bold">
                                          {item.title}
                                        </span>
                                      </div>
                                    </div>
                                  </div>

                                  <div className="">
                                    <div className="d-flex gap-4">
                                      {values[
                                        item.checked as keyof initialProps
                                      ] && (
                                        <>
                                          <PhoneInput
                                            onlyCountries={countryCodes}
                                            country={"in"}
                                            value={
                                              values[
                                                item.number as keyof initialProps
                                              ]
                                            }
                                            onChange={(phone) =>
                                              setFieldValue(item.number, phone)
                                            }
                                            containerClass="d-sm-block d-none"
                                            inputClass={clsx(
                                              `form-control bg-transparent input-mobile ${
                                                values[
                                                  item.number as keyof initialProps
                                                ] === invalid
                                                  ? "inValidBorder"
                                                  : ""
                                              }`
                                            )}
                                            placeholder="Mobile Number"
                                            inputStyle={phoneInputStyle}
                                          />
                                        </>
                                        // <Field
                                        //   name={`${item.number}`}
                                        //   type={"number"}
                                        //   className={`form-control form-control-solid input-focus-border-line w-sm-auto w-90px d-sm-block d-none ${""}`}
                                        //   placeholder="Mobile Number"
                                        // />
                                      )}
                                      <div className="d-flex justify-content-end">
                                        <div className="form-check form-check-solid form-check-custom form-switch">
                                          <Field
                                            type="checkbox"
                                            className="form-check-input w-sm-45px h-sm-30px w-35px h-25px cursor-pointer"
                                            id={`${item.checked}`}
                                            name={`${item.checked}`}
                                          />
                                          <label
                                            className="form-check-label"
                                            htmlFor={`${item.checked}`}
                                          ></label>
                                        </div>
                                      </div>
                                    </div>
                                    <div className="fv-plugins-message-container d-sm-block d-none">
                                      <ErrorMessage
                                        name={`${item.number}`}
                                        component="div"
                                        className="fv-help-block"
                                      />
                                    </div>
                                  </div>
                                </div>

                                <div>
                                  {
                                    values[
                                      item.checked as keyof initialProps
                                    ] && (
                                      <PhoneInput
                                        onlyCountries={countryCodes}
                                        country={"in"}
                                        value={
                                          values[
                                            item.number as keyof initialProps
                                          ]
                                        }
                                        onChange={(phone) =>
                                          setFieldValue(item.number, phone)
                                        }
                                        inputClass={clsx(
                                          `form-control bg-transparent input-mobile ${
                                            values[
                                              item.number as keyof initialProps
                                            ] === invalid
                                              ? "inValidBorder"
                                              : ""
                                          }`
                                        )}
                                        containerClass="d-sm-none d-block mt-4"
                                        placeholder="Mobile Number"
                                        inputStyle={phoneInputStyle}
                                      />
                                    )
                                    // <Field
                                    //   name={`${item.number}`}
                                    //   type={"number"}
                                    //   className={`form-control form-control-solid input-focus-border-line w-sm-auto d-sm-none d-block ${""}`}
                                    //   placeholder="Mobile Number"
                                    // />
                                  }
                                </div>
                                <div className="fv-plugins-message-container d-sm-none d-block">
                                  <ErrorMessage
                                    name={`${item.number}`}
                                    component="div"
                                    className="fv-help-block"
                                  />
                                </div>
                                {appsNotification.length - 1 !== i ? (
                                  <div className="separator separator-dashed my-5"></div>
                                ) : null}
                              </Fragment>
                            );
                        })}

                        <div className="d-flex justify-content-end align-items-center gap-5 pt-12">
                          <button
                            className="btn btn-light btn-active-light-primary"
                            onClick={() => setShowEdit(false)}
                            type="button"
                          >
                            Cancel
                          </button>
                          <button className="btn btn-primary" type="submit">
                            {updating ? PLEASE_WAIT : "Save"}
                          </button>
                        </div>
                      </Form>
                    );
                  }}
                </Formik>
              </>
            ) : (
              <div>
                {!hasApps && <NoDataFound dataName="apps" />}
                <NotificationSettings />
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

const mapStateToProps = (state: any) => {
  return {
    settings: state.notificationReducer.settings,
    loading: state.notificationReducer.loading,
    updating: state.notificationReducer.updating,
  };
};

const mapDispatchToProps = (dispatch: any) => {
  return {
    getNotification: (id: string) => dispatch(getNotificationAction(id)),
    updateNotification: (
      data: initialProps,
      callback: Function,
      onError: Function
    ) => dispatch(updateNotificationAction(data, callback, onError)),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(Notifications);
