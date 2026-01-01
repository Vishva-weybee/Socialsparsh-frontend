import { Fragment } from "react";
import { appsInfo } from "../../../../helpers/globalVariables";
import {
  ErrorMessage,
  Field,
  FormikHelpers,
  FormikState,
  FormikValues,
  useFormikContext,
} from "formik";
import { PlanModel } from "../../profile/components/Billing/BillingStatus";
type Props = {
  id?: string;
  isEditing: boolean;
  plan?: PlanModel;
};

export default function AppManageUser({ id, isEditing = false, plan }: Props) {
  const {
    errors,
    touched,
    values,
  }: FormikState<FormikValues> & FormikHelpers<FormikValues> =
    useFormikContext();

  return (
    <div className="card mb-5 mb-xl-10">
      <div
        id="kt_account_settings_connected_accounts"
        className="collapse show"
      >
        <div className="border-top p-sm-9 p-3">
          <div className="py-2">
            <div role="group">
              {appsInfo.map((app, index: number) => {
                return (
                  <Fragment key={index}>
                    <div className="d-flex flex-stack justify-content-between">
                      <div className="d-flex flex-sm-row flex-column w-50 justify-content-between">
                        <div className="d-flex justify-content-start align-items-center w-sm-100px">
                          <img
                            src={app.logo}
                            className="w-30px me-sm-6 me-3"
                            alt={app.name}
                          />

                          <div className="d-flex flex-column">
                            <a href="#" className="fs-5 text-dark fw-bold">
                              {app.name}
                            </a>
                          </div>
                        </div>
                        {isEditing &&
                          plan &&
                          values.apps[index]?.selected &&
                          plan?.apps?.find((x: any) => x.app == app.id)?.used !=
                            null && (
                            <div className="d-flex flex-sm-center flex-start mt-sm-0 mt-3 me-sm-0 me-3">
                              <span className="fs-6 me-sm-5 me-2 text-muted fw-semibold">
                                Used :
                              </span>
                              <span className="fs-5 fw-semibold text-dark">
                                {
                                  plan?.apps?.find((x: any) => x.app == app.id)
                                    ?.used
                                }
                              </span>
                            </div>
                          )}
                      </div>
                      <div>
                        <div className="d-flex gap-4">
                          {values.apps[index]?.selected && (
                            <Field
                              name={`apps.${index}.assigned`}
                              type={"number"}
                              className={`form-control form-control-solid input-focus-border-line w-sm-auto w-90px ${
                                touched[`apps`] &&
                                (touched[`apps`] as any)[index]?.assigned &&
                                errors[`apps`] &&
                                (errors[`apps`] as any)[index]?.assigned &&
                                "is-invalid inValidBorder"
                              }`}
                              placeholder="Limit"
                            />
                          )}
                          <div className="d-flex justify-content-end">
                            <div className="form-check form-check-solid form-check-custom form-switch">
                              <Field
                                type="checkbox"
                                className="form-check-input w-sm-45px h-sm-30px w-35px h-25px cursor-pointer"
                                id="googleswitch"
                                name={`apps[${index}].selected`}
                              />
                              <label
                                className="form-check-label"
                                htmlFor="googleswitch"
                              ></label>
                            </div>
                          </div>
                        </div>
                        <div className="fv-plugins-message-container">
                          <ErrorMessage
                            name={`apps.${index}.assigned`}
                            component="div"
                            className="fv-help-block"
                          />
                        </div>
                      </div>
                    </div>
                    {appsInfo.length - 1 !== index && (
                      <div className="separator separator-dashed my-5"></div>
                    )}
                  </Fragment>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
