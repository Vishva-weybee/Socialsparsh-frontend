import { PLEASE_WAIT, SUBMIT } from "@src/app/helpers/GlobalConstants";
import {
  addUserBillDetail,
  getUserPlanDetails,
  updateUserBillDetail,
} from "@src/app/reducers/billingReducer/billingAction";
import { getAllPaymentMethod } from "@src/app/reducers/paymentReducers/paymentAction";
import { getAllSubscriptionPlans } from "@src/app/reducers/subscriptionPlans/subscriptionPlanAction";
import {
  ErrorMessage,
  Field,
  FieldArray,
  Form,
  Formik,
  useFormikContext,
} from "formik";
import moment from "moment";
import { Fragment, useEffect, useState } from "react";
import { connect } from "react-redux";
import { useParams } from "react-router";
import Select from "react-select";
import { string, object, number, mixed, array } from "yup";
import { PlanModel } from "./BillingStatus";
import AppManageUser from "../../../admin/Users/AppManageUser";
import { appsInfo } from "@src/app/helpers/globalVariables";
import {
  BillDetails,
  GetUserBillDetail,
} from "@src/app/reducers/billingReducer/billingService";
import Loader from "@src/app/components/commomComponent/common/Loader";

const theApps: any[] = appsInfo.map((obj) => {
  return {
    app: obj.id,
    name: obj.name,
    assigned: "",
    selected: false,
    used: "",
  };
});

interface AddBillModel {
  addUserBill: Function;
  updateUserBill: Function;
  getPaymentMethod: Function;
  pmData: any;
  spData: any;
  getSubscriptionPlan: Function;
  getUserPlans: Function;
  isEditing?: boolean;
  plan?: PlanModel;
  cancelFun?: Function;
  isChildren?: boolean;
}

const getDueDate = (
  date: any,
  planId: string | number | undefined,
  spData: any
) => {
  const additionalMonths = spData?.data?.find((x: any) => x.id == planId);
  var unit;
  if (additionalMonths.validityType == "Yearly") {
    unit = "years";
  } else if (additionalMonths.validityType == "Monthly") {
    unit = "months";
  } else {
    unit = "days";
  }
  const endDate = moment(date)
    .add(additionalMonths?.validity, unit)
    .subtract(1, "day")
    .format("yyyy-MM-DD");
  return endDate;
};

const FormFields = ({
  spData,
  plan,
  pmData,
  isInvoiceDateDisable,
  setIsInvoiceDateDisable,
}: {
  spData: any;
  plan: any;
  pmData: any;
  isInvoiceDateDisable: any;
  setIsInvoiceDateDisable: Function;
}) => {
  const { isSubmitting, values, setFieldValue, setValues, errors, touched } =
    useFormikContext<BillDetails>();

  useEffect(() => {
    if (values.paymentDate || values.paymentMethodId) {
      setIsInvoiceDateDisable(false);
    } else {
      setFieldValue("invoiceDate", "");
      setIsInvoiceDateDisable(true);
    }
  }, [
    values.paymentDate,
    values.paymentMethodId,
    setFieldValue,
    setIsInvoiceDateDisable,
  ]);

  return (
    <div className="p-sm-9 p-3">
      <fieldset disabled={isSubmitting}>
        {/* Plan */}
        <div className="row mb-md-6 mb-3">
          <label className="col-lg-4 col-form-label fw-bold fs-6 required">
            Plan
          </label>
          <div className="col-lg-8">
            {spData?.data?.length > 0 ? (
              <div>
                <Select
                  isDisabled={plan?.subscriptionPlanId ? true : false}
                  placeholder="Select Plan"
                  options={spData?.data}
                  getOptionLabel={(option) => option.name}
                  getOptionValue={(option) => option.id}
                  onChange={(selected: any) => {
                    const newApps = theApps.map((x: any, i: number) => {
                      if (selected[x.name?.toLowerCase()])
                        return {
                          ...x,
                          selected: true,
                          assigned: selected[x.name?.toLowerCase()],
                          used: plan?.apps[i]?.used || "",
                        };
                      else
                        return {
                          ...x,
                          selected: false,
                        };
                    });
                    setValues({
                      ...values,
                      subscriptionPlanId: selected.id,
                      price: selected.discountedPrice || selected.price,
                      gst: selected.gst,
                      // hsn: selected.hsn,
                      originalPrice: selected.price,
                      startDate: moment(new Date()).format("yyyy-MM-DD"),
                      endDate: getDueDate(
                        moment(new Date()).format("yyyy-MM-DD"),
                        selected.id,
                        spData
                      ),
                      apps: newApps,
                    });
                  }}
                  value={spData?.data?.find(
                    (option: any) => option.id === values.subscriptionPlanId
                  )}
                  defaultValue={spData?.data?.find(
                    (option: any) => option.id === values.subscriptionPlanId
                  )}
                />
                <div className="fv-plugins-message-container">
                  <ErrorMessage
                    name="subscriptionPlanId"
                    component="div"
                    className="fv-help-block"
                  />
                </div>
              </div>
            ) : null}
          </div>
        </div>
        {/* Actual Price */}
        <div className="row mb-md-6 mb-3">
          <label className="col-lg-4 col-form-label fw-bold fs-6 required">
            Original Price
          </label>
          <div className="col-lg-8">
            <Field
              type="number"
              className={`form-control form-control-lg form-control-solid input-focus-border-line`}
              placeholder="Original Price"
              name="originalPrice"
              id="originalPrice"
              readOnly
            />
            <div className="fv-plugins-message-container">
              <ErrorMessage
                name="originalPrice"
                component="div"
                className="fv-help-block"
              />
            </div>
          </div>
        </div>
        {/* Discounted Price */}
        <div className="row mb-md-6 mb-3">
          <label className="col-lg-4 col-form-label fw-bold fs-6 required">
            Price
          </label>
          <div className="col-lg-8">
            <Field
              type="number"
              className={`form-control form-control-lg form-control-solid input-focus-border-line`}
              placeholder="Price"
              name="price"
              id="price"
            />
            <div className="fv-plugins-message-container">
              <ErrorMessage
                name="price"
                component="div"
                className="fv-help-block"
              />
            </div>
          </div>
        </div>

        {/* GST */}
        <div className="row mb-md-6 mb-3">
          <label className="col-lg-4 col-form-label fw-bold fs-6 required">
            GST (%)
          </label>
          <div className="col-lg-8">
            <Field
              type="number"
              className={`form-control form-control-lg form-control-solid input-focus-border-line`}
              placeholder="GST (%)"
              name="gst"
              id="gst"
              readOnly
            />
            <div className="fv-plugins-message-container">
              <ErrorMessage
                name="gst"
                component="div"
                className="fv-help-block"
              />
            </div>
          </div>
        </div>
        {/* HSN */}
        {/* <div className="row mb-md-6 mb-3">
          <label className="col-lg-4 col-form-label fw-bold fs-6 required">
            HSN
          </label>
          <div className="col-lg-8">
            <Field
              type="text"
              className={`form-control form-control-lg form-control-solid input-focus-border-line`}
              placeholder="HSN"
              name="hsn"
              id="hsn"
              readOnly
            />
            <div className="fv-plugins-message-container">
              <ErrorMessage
                name="hsn"
                component="div"
                className="fv-help-block"
              />
            </div>
          </div>
        </div> */}
        {/* quantity */}
        <div className="row mb-md-6 mb-3">
          <label className="col-lg-4 col-form-label fw-bold fs-6 required">
            Quantity
          </label>
          <div className="col-lg-8">
            <Field
              type="number"
              className={`form-control form-control-lg form-control-solid input-focus-border-line`}
              placeholder="quantity"
              name="quantity"
              id="quantity"
            />
            <div className="fv-plugins-message-container">
              <ErrorMessage
                name="quantity"
                component="div"
                className="fv-help-block"
              />
            </div>
          </div>
        </div>

        {/* Start Date */}
        <div className="row mb-md-6 mb-3">
          <label className="col-lg-4 col-form-label fw-bold fs-6 required">
            Start Date
          </label>
          <div className="col-lg-8">
            <Field
              type="date"
              id="startDate"
              className={`form-control form-control-lg form-control-solid input-focus-border-line`}
              placeholder=""
              name="startDate"
              value={values.startDate}
              onChange={(e: any) => {
                setValues({
                  ...values,
                  startDate: moment(e.target.value).format("yyyy-MM-DD"),
                  endDate: getDueDate(
                    e.target.value,
                    values.subscriptionPlanId,
                    spData
                  ),
                });
              }}
            />
            <div className="fv-plugins-message-container">
              <ErrorMessage
                name="startDate"
                component="div"
                className="fv-help-block"
              />
            </div>
          </div>
        </div>
        {/* End Date */}
        <div className="row mb-md-6 mb-3">
          <label className="col-lg-4 col-form-label fw-bold fs-6 required">
            End Date
          </label>
          <div className="col-lg-8">
            <Field
              type="date"
              id="endDate"
              className={`form-control form-control-lg form-control-solid input-focus-border-line`}
              placeholder=""
              name="endDate"
            />
            <div className="fv-plugins-message-container">
              <ErrorMessage
                name="endDate"
                component="div"
                className="fv-help-block"
              />
            </div>
          </div>
        </div>
        {/* Payment Mode */}
        <div className="row mb-md-6 mb-3">
          <label className="col-lg-4 col-form-label fw-bold fs-6">
            Payment Mode
          </label>
          <div className="col-lg-8">
            {pmData?.length > 0 ? (
              <>
                <div>
                  <Select
                    placeholder="Select Payment Mode"
                    options={pmData}
                    getOptionLabel={(option) => option.name}
                    getOptionValue={(option) => option.id}
                    isClearable={values.paymentMethodId ? true : false}
                    name="paymentMethodId"
                    defaultValue={
                      values?.paymentMethodId === ""
                        ? "Select Payment Mode"
                        : pmData?.find(
                            (option: any) =>
                              option.id === values.paymentMethodId
                          )
                    }
                    onChange={(selected: any) => {
                      setFieldValue("paymentMethodId", selected?.id);
                    }}
                  />
                  <div className="fv-plugins-message-container">
                    <ErrorMessage
                      name="paymentMethodId"
                      component="div"
                      className="fv-help-block"
                    />
                  </div>
                </div>
              </>
            ) : null}
          </div>
        </div>
        {/* Payment Date */}
        <div className="row mb-md-6 mb-3">
          <label className="col-lg-4 col-form-label fw-bold fs-6">
            Payment Date
          </label>
          <div className="col-lg-8">
            <Field
              type="date"
              id="paymentDate"
              className={`form-control form-control-lg form-control-solid input-focus-border-line`}
              placeholder=""
              name="paymentDate"
            />
            <div className="fv-plugins-message-container">
              <ErrorMessage
                name="paymentDate"
                component="div"
                className="fv-help-block"
              />
            </div>
          </div>
        </div>
        {/* Invoice Date */}
        <div className="row mb-md-6 mb-3">
          <label className="col-lg-4 col-form-label fw-bold fs-6">
            Invoice Date
          </label>
          <div className="col-lg-8">
            <Field
              disabled={isInvoiceDateDisable}
              type="date"
              id="invoiceDate"
              className={`form-control form-control-lg form-control-solid input-focus-border-line`}
              placeholder=""
              name="invoiceDate"
            />
            <div className="fv-plugins-message-container">
              <ErrorMessage
                name="invoiceDate"
                component="div"
                className="fv-help-block"
              />
            </div>
          </div>
        </div>
        {/* Other Details */}
        <div className="row  mb-md-6 mb-3">
          <label className="col-lg-4 col-form-label fw-bold fs-6">
            Other Details
          </label>
          <div className="col-lg-8">
            <Field
              as="textarea"
              className={`form-control form-control-lg form-control-solid input-focus-border-line`}
              placeholder="Other details"
              name="otherDetails"
              id="otherDetails"
            />
          </div>
        </div>
        {/* Payment Ref */}
        <div className="row">
          <label className="col-lg-4 col-form-label fw-bold fs-6">
            Transaction Id
          </label>
          <div className="col-lg-8">
            <Field
              className={`form-control form-control-lg form-control-solid input-focus-border-line`}
              placeholder="Transaction Id"
              name="transactionId"
              id="transactionId"
            />
          </div>
        </div>
      </fieldset>
    </div>
  );
};
export function ScrollToError() {
  const formik = useFormikContext();
  const submitting = formik?.isSubmitting;

  useEffect(() => {
    const el = document.querySelector(".fv-help-block");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [submitting]);
  return null;
}
const AddEditUserPlan: React.FC<AddBillModel> = ({
  addUserBill,
  updateUserBill,
  getPaymentMethod,
  pmData,
  spData,
  getSubscriptionPlan,
  getUserPlans,
  isEditing = false,
  plan,
  cancelFun = () => {},
}) => {
  const { id } = useParams();
  const [isPlanLoading, setIsPlanLoading] = useState(true);
  const [isInvoiceDateDisable, setIsInvoiceDateDisable] = useState(true);
  useEffect(() => {
    if (!pmData) getPaymentMethod();
    if (!spData?.data) getSubscriptionPlan();
  }, []);
  useEffect(() => {
    if (plan?.id) {
      setIsPlanLoading(true);
      GetUserBillDetail({ userId: id, id: plan?.id })
        .then((res: BillDetails) => {
          const {
            bot,
            botUsed,
            webUsed,
            web,
            postUsed,
            post,
            cardUsed,
            card,
            campaignUsed,
            campaign,
            contact,
            ...rest
          } = res;
          setInitialValues({
            ...rest,
            startDate: res.startDate
              ? moment(res.startDate).format("yyyy-MM-DD")
              : "",
            endDate: res.endDate
              ? moment(res.endDate).format("yyyy-MM-DD")
              : "",
            paymentDate: res.paymentDate
              ? moment(res.paymentDate).format("yyyy-MM-DD")
              : "",
            invoiceDate: res.invoiceDate
              ? moment(res.invoiceDate).format("yyyy-MM-DD")
              : "",
            apps: theApps.map((item) => {
              const Check = res.apps.find((app: any) => app.app == item.app);
              return {
                ...item,
                selected: Check ? true : false,
                assigned: Check?.assigned,
                ...Check,
              };
            }),
            userSubPlans: res.userSubPlans.map((userSubPlan) => {
              return {
                ...userSubPlan,
                apps: theApps.map((item) => {
                  const Check = userSubPlan.apps.find(
                    (app: any) => app.app == item.app
                  );
                  return {
                    ...item,
                    selected: Check?.assigned ? true : false,
                    assigned: Check?.assigned,
                    ...Check,
                  };
                }),
                PlanTotal: userSubPlan.price * userSubPlan.quantity,

                startDate: userSubPlan.startDate
                  ? moment(userSubPlan.startDate).format("yyyy-MM-DD")
                  : "",
                endDate: userSubPlan.endDate
                  ? moment(userSubPlan.endDate).format("yyyy-MM-DD")
                  : "",
              };
            }),

            // plan?.apps?.map((app: { assigned: undefined }) => ({
            //   ...app,
            //   selected: app.assigned !== undefined,
            // })),
          });
        })
        .finally(() => {
          setIsPlanLoading(false);
        });
    }
  }, [id]);

  const initialValue: BillDetails = {
    invoiceDate: "",
    paymentMethodId: "",
    paymentDate: "",
    status: "",
    isActive: false,
    apps: plan?.apps || theApps,
    userSubPlans: [],
    id: 0,
    subscriptionPlanId: 0,
    subscriptionPlanName: "",
    subscriptionPlanType: 0,
    startDate: "",
    endDate: "",
    price: 0,
    originalPrice: 0,
    discountedPrice: 0,
    gst: 0,
    quantity: 1,
    taxAmount: 0,
    totalAmount: 0,
    otherDetails: "",
    hsn: "",
  };
  const [initialValues, setInitialValues] = useState<BillDetails>(initialValue);
  const validationSchema = object().shape({
    subscriptionPlanId: number().test(
      "test",
      "Plan is required",
      function (value) {
        return value != 0;
      }
    ),
    // price: string().required("Price is required"),
    startDate: string().required("Start date is required"),
    endDate: string().required("End date is required"),
    paymentDate: string().test(
      "test",
      "Payment Date is required",
      function (value) {
        return !(
          this.parent.paymentMethodId &&
          (value == "" || value == undefined)
        );
      }
    ),
    paymentMethodId: string()
      .test("test", "Payment Method is required", function (value) {
        return !(
          this.parent.paymentDate &&
          (value == "" || value == undefined)
        );
      })
      .nullable(),
    invoiceDate: string().test(
      "test",
      "Invoice Date is required",
      function (value) {
        return !(
          (this.parent.paymentDate || this.parent.paymentMethodId) &&
          (value == "" || value == undefined)
        );
      }
    ),
    apps: array().of(
      object().shape({
        assigned: string().test({
          name: "testAssign",
          test: function (value) {
            const selected: any = this.parent.selected;
            if (selected && !value) {
              return false;
            }
            return true;
          },
          message: "Limit is required",
        }),
      })
    ),
  });
  if (isPlanLoading && plan?.id) {
    return <Loader fullScreen />;
  }
  function calculateTotalAndGst(values: BillDetails) {
    let total = 0;
    let totalGst = 0;
    let gst: { percentage: any; amount: any }[] = [];

    const gstMap = new Map();
    total += values.price * values.quantity;
    const mainGstAmount = (total * values.gst || 0) / 100;
    totalGst += mainGstAmount;
    gstMap.set(values.gst || 0, mainGstAmount);
    if (values.userSubPlans && values.userSubPlans.length > 0) {
      values.userSubPlans.forEach(
        (subPlan: { PlanTotal: number; gst: number }) => {
          total += subPlan.PlanTotal;

          if (subPlan.PlanTotal > 0) {
            const gstAmount = (subPlan.PlanTotal * subPlan.gst) / 100;
            totalGst += gstAmount;
            const existingGst = gstMap.get(subPlan.gst) || 0;
            gstMap.set(subPlan.gst, existingGst + gstAmount);
          }
        }
      );
    }
    gst = Array.from(gstMap.entries()).map(([percentage, amount]) => ({
      percentage,
      amount,
    }));

    return { total, totalGst, gst };
  }

  return (
    <Formik
      enableReinitialize
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={async (values, { resetForm }) => {
        const getAssigned = (data: any[], app: string) => {
          const assignedApp = data.find((appInfo) => appInfo.name === app);
          if (!assignedApp?.selected) {
            return null;
          }
          // return assignedApp?.selected ? assignedApp.assigned : null;
          // If checked but the input is empty, return 0 or null
          return assignedApp.assigned !== "" ? assignedApp.assigned : null;
        };
        const { apps, ...rest } = values;

        // this need to be optimize very badly
        const appUpdate = {
          ...rest,
          Post: getAssigned(values.apps, "Post"),
          Web: getAssigned(values.apps, "Web"),
          Bot: getAssigned(values.apps, "Bot"),
          Card: getAssigned(values.apps, "Card"),
          Campaign: getAssigned(values.apps, "Campaign"),
          WhatsApp: getAssigned(values.apps, "WhatsApp"),
          Contact: getAssigned(values.apps, "Contact"),
          CRM: getAssigned(values.apps, "CRM"),
          userSubPlans:
            values.userSubPlans.length > 0
              ? values.userSubPlans.map((item) => {
                  return {
                    ...item,
                    Post: getAssigned(item.apps, "Post"),
                    Web: getAssigned(item.apps, "Web"),
                    Bot: getAssigned(item.apps, "Bot"),
                    Card: getAssigned(item.apps, "Card"),
                    Campaign: getAssigned(item.apps, "Campaign"),
                    WhatsApp: getAssigned(item.apps, "WhatsApp"),
                    Contact: getAssigned(values.apps, "Contact"),
                    CRM: getAssigned(values.apps, "CRM"),
                    // price: item.discountedPrice,
                  };
                })
              : [],
        };
        if (!isEditing) {
          await addUserBill({ ...appUpdate, userId: id }, () => {
            getUserPlans(id);
            resetForm();
          });
        } else {
          await updateUserBill(
            { ...appUpdate, userId: id, id: plan?.id },
            () => {
              getUserPlans(id);
              resetForm();
              cancelFun();
            }
          );
        }
        //
      }}
    >
      {({
        isSubmitting,
        values,
        setFieldValue,
        setValues,
        errors,
        touched,
        handleSubmit,
        submitForm,
      }) => {
        const { gst, total, totalGst } = calculateTotalAndGst(values);

        return (
          <Form onSubmit={handleSubmit}>
            <ScrollToError />
            <FormFields
              plan={plan}
              pmData={pmData}
              spData={spData}
              isInvoiceDateDisable={isInvoiceDateDisable}
              setIsInvoiceDateDisable={setIsInvoiceDateDisable}
            />
            {/* <AppManageUser id={id} isEditing={isEditing} /> */}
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
                            {isEditing && values?.apps[index].used != null && (
                              <div className="d-flex flex-sm-center flex-start mt-sm-0 mt-3 me-sm-0 me-3">
                                <span className="fs-6 me-sm-5 me-2 text-muted fw-semibold">
                                  Used :
                                </span>
                                <span className="fs-5 fw-semibold text-dark">
                                  {values?.apps[index].used}
                                </span>
                              </div>
                            )}
                          </div>
                          <div>
                            <div className="d-flex gap-4">
                              {values?.apps[index]?.selected && (
                                <Field
                                  name={`apps[${index}].assigned`}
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
                                    // onChange={(e) => {
                                    //   setFieldValue(
                                    //     `apps[${index}].selected`,
                                    //     e.target.checked
                                    //   );
                                    // }}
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
                                name={`apps[${index}].assigned`}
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
            <div className="border-top p-sm-2 p-1">
              <FieldArray
                name="userSubPlans"
                render={(arrayHelpers) => (
                  <>
                    <div className="row mb-md-6 m-2 d-flex align-items-center justify-content-end">
                      <div className="col-md-2 d-flex justify-content-end">
                        <button
                          type="button"
                          className="btn btn-primary"
                          onClick={() =>
                            arrayHelpers.push({ isOpen: true, apps: theApps })
                          }
                        >
                          Add More Plan
                        </button>
                      </div>
                    </div>
                    {values.userSubPlans && values.userSubPlans.length > 0 && (
                      <div className="row mb-md-6 m-2 d-flex align-items-center">
                        <div className="col-md-2 fs-5 text-dark fw-bold">
                          Plan
                        </div>
                        <div className="col-md-2 fs-5 text-dark fw-bold">
                          Qty
                        </div>
                        <div className="col-md-2 fs-5 text-dark fw-bold">
                          Original Price
                        </div>
                        <div className="col-md-2 fs-5 text-dark fw-bold">
                          Price
                        </div>
                        <div className="col-md-1 fs-5 text-dark fw-bold">
                          GST
                        </div>
                        <div className="col-md-2 fs-5 text-dark fw-bold">
                          Total
                        </div>
                        <div className="col-md-1 fs-5 text-dark fw-bold d-flex justify-content-center">
                          Action
                        </div>
                      </div>
                    )}
                    {values.userSubPlans &&
                      values.userSubPlans.length > 0 &&
                      values.userSubPlans.map((userSubPlan, index) => (
                        <>
                          <div
                            className="row mb-md-6 m-2 d-flex align-items-center"
                            key={index}
                          >
                            <div className="col-md-2">
                              {spData?.data?.length > 0 ? (
                                <div>
                                  <Select
                                    placeholder="Select Plan"
                                    options={spData?.data}
                                    getOptionLabel={(option) => option.name}
                                    getOptionValue={(option) => option.id}
                                    onChange={(selected: any) => {
                                      const newApps = theApps.map(
                                        (x: any, i: number) => {
                                          if (
                                            selected[x.name?.toLowerCase()] ||
                                            selected[x.name]
                                          )
                                            return {
                                              ...x,
                                              selected: true,
                                              assigned:
                                                selected[x.name?.toLowerCase()],
                                              used: plan?.apps[i]?.used || "",
                                            };
                                          else
                                            return {
                                              ...x,
                                              selected: false,
                                            };
                                        }
                                      );
                                      setFieldValue(`userSubPlans.${index}`, {
                                        ...userSubPlan,
                                        discountedPrice:
                                          selected.discountedPrice,
                                        originalPrice: selected.price,
                                        PlanTotal:
                                          (selected.discountedPrice ||
                                            selected.price) *
                                          (userSubPlan.quantity || 1),
                                        price:
                                          selected.discountedPrice ||
                                          selected.price,
                                        gst: selected.gst || 0,
                                        quantity: userSubPlan.quantity || 1,
                                        subscriptionPlanId: selected.id,
                                        isOpen: true,
                                        apps: newApps,
                                        startDate: moment(new Date()).format(
                                          "yyyy-MM-DD"
                                        ),
                                        endDate: getDueDate(
                                          moment(new Date()).format(
                                            "yyyy-MM-DD"
                                          ),
                                          selected.id,
                                          spData
                                        ),
                                      });
                                    }}
                                    name={`userSubPlans.${index}.subscriptionPlanId`}
                                    value={spData?.data?.find(
                                      (option: any) =>
                                        option.id ===
                                        userSubPlan.subscriptionPlanId
                                    )}
                                    defaultValue={spData?.data?.find(
                                      (option: any) =>
                                        option.id ===
                                        userSubPlan.subscriptionPlanId
                                    )}
                                  />
                                  <div className="fv-plugins-message-container">
                                    <ErrorMessage
                                      name="subscriptionPlanId"
                                      component="div"
                                      className="fv-help-block"
                                    />
                                  </div>
                                </div>
                              ) : null}
                            </div>
                            <div className="col-md-2">
                              <Field
                                type="number"
                                className={`form-control form-control-lg form-control-solid input-focus-border-line`}
                                placeholder="Qty"
                                name={`userSubPlans.${index}.quantity`}
                                id={`userSubPlans.${index}.quantity`}
                                min={0}
                                onChange={(e: any) => {
                                  setFieldValue(
                                    `userSubPlans.${index}.quantity`,
                                    e.target.value
                                  );
                                  setFieldValue(
                                    `userSubPlans.${index}.PlanTotal`,
                                    e.target.value > 0
                                      ? userSubPlan.price * e.target.value
                                      : 0
                                  );
                                }}
                              />
                            </div>

                            <div className="col-md-2">
                              <Field
                                type="number"
                                className={`form-control form-control-lg form-control-solid input-focus-border-line`}
                                placeholder="Amount"
                                name={`userSubPlans.${index}.originalPrice`}
                                id={`userSubPlans.${index}.originalPrice`}
                                min={0}
                                readOnly
                              />
                            </div>
                            <div className="col-md-2">
                              <Field
                                type="number"
                                className={`form-control form-control-lg form-control-solid input-focus-border-line`}
                                placeholder="Price"
                                name={`userSubPlans.${index}.price`}
                                id={`userSubPlans.${index}.price`}
                                min={0}
                                onChange={(e: any) => {
                                  setFieldValue(
                                    `userSubPlans.${index}.price`,
                                    parseInt(e.target.value)
                                  );
                                  setFieldValue(
                                    `userSubPlans.${index}.PlanTotal`,
                                    e.target.value * userSubPlan.quantity
                                  );
                                }}
                              />
                            </div>
                            <div className="col-md-1">
                              <Field
                                type="number"
                                className={`form-control form-control-lg form-control-solid input-focus-border-line`}
                                placeholder="GST"
                                name={`userSubPlans.${index}.gst`}
                                id={`userSubPlans.${index}.gst`}
                                min={0}
                                readOnly
                              />
                            </div>
                            <div className="col-md-2">
                              <Field
                                type="number"
                                className={`form-control form-control-lg form-control-solid input-focus-border-line`}
                                placeholder="PlanTotal"
                                name={`userSubPlans.${index}.PlanTotal`}
                                id={`userSubPlans.${index}.PlanTotal`}
                                readOnly
                              />
                            </div>
                            <div className="col-md-1 d-flex justify-content-between">
                              <button
                                type="button"
                                onClick={() => {
                                  setFieldValue(
                                    `userSubPlans.${index}.isOpen`,
                                    userSubPlan.isOpen ? false : true
                                  );
                                }}
                                className="btn btn-icon btn-info"
                              >
                                <i
                                  className={`fas ${
                                    !userSubPlan.isOpen
                                      ? "fa-chevron-down"
                                      : "fa-chevron-up"
                                  }`}
                                ></i>
                              </button>
                              <button
                                type="button"
                                className="btn btn-icon btn-danger ms-2"
                                onClick={() => {
                                  arrayHelpers.remove(index);
                                }}
                              >
                                <i className="fas fa-trash"></i>
                              </button>
                            </div>
                          </div>
                          <div
                            className={`row mb-md-6 m-2 ${
                              userSubPlan.isOpen ? "d-flex" : "d-none"
                            } align-items-center`}
                          >
                            <div className="border-top p-sm-9 p-1">
                              <div className="py-2">
                                <div role="group">
                                  {appsInfo.map((app, appIndex: number) => {
                                    return (
                                      <Fragment key={appIndex}>
                                        <div className="d-flex flex-stack justify-content-between">
                                          <div className="d-flex flex-sm-row flex-column w-50 justify-content-between">
                                            <div className="d-flex justify-content-start align-items-center w-sm-100px">
                                              <img
                                                src={app.logo}
                                                className="w-30px me-sm-6 me-3"
                                                alt={app.name}
                                              />

                                              <div className="d-flex flex-column">
                                                <a
                                                  href="#"
                                                  className="fs-5 text-dark fw-bold"
                                                >
                                                  {app.name}
                                                </a>
                                              </div>
                                            </div>
                                            {isEditing &&
                                              values?.userSubPlans[index].apps[
                                                appIndex
                                              ]?.selected &&
                                              values?.userSubPlans[
                                                index
                                              ].apps?.find(
                                                (x: any) => x.app == app.id
                                              )?.used != null && (
                                                <div className="d-flex flex-sm-center flex-start mt-sm-0 mt-3 me-sm-0 me-3">
                                                  <span className="fs-6 me-sm-5 me-2 text-muted fw-semibold">
                                                    Used :
                                                  </span>
                                                  <span className="fs-5 fw-semibold text-dark">
                                                    {
                                                      values?.userSubPlans[
                                                        index
                                                      ].apps?.find(
                                                        (x: any) =>
                                                          x.app == app.id
                                                      )?.used
                                                    }
                                                  </span>
                                                </div>
                                              )}
                                          </div>
                                          <div>
                                            <div className="d-flex gap-4">
                                              {values?.userSubPlans[index].apps[
                                                appIndex
                                              ]?.selected && (
                                                <Field
                                                  name={`userSubPlans[${index}].apps[${appIndex}].assigned`}
                                                  type={"number"}
                                                  className={`form-control form-control-solid input-focus-border-line w-sm-auto w-90px`}
                                                  placeholder="Limit"
                                                />
                                              )}
                                              <div className="d-flex justify-content-end">
                                                <div className="form-check form-check-solid form-check-custom form-switch">
                                                  <Field
                                                    type="checkbox"
                                                    className="form-check-input w-sm-45px h-sm-30px w-35px h-25px cursor-pointer"
                                                    id={`userSubPlans[${index}].apps[${appIndex}].selected`}
                                                    name={`userSubPlans[${index}].apps[${appIndex}].selected`}
                                                    // onChange={(e) => {
                                                    //   setFieldValue(
                                                    //     `apps[${index}].selected`,
                                                    //     e.target.checked
                                                    //   );
                                                    // }}
                                                  />
                                                  <label
                                                    className="form-check-label"
                                                    htmlFor={`userSubPlans[${index}].apps[${appIndex}].selected`}
                                                  ></label>
                                                </div>
                                              </div>
                                            </div>
                                            <div className="fv-plugins-message-container">
                                              <ErrorMessage
                                                name={`userSubPlans[${index}].apps[${appIndex}].assigned`}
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
                                  {/* Start Date */}
                                  <div className="row mb-md-6">
                                    <label className="col-lg-4 col-form-label fw-bold fs-6 required">
                                      Start Date
                                    </label>
                                    <div className="col-lg-8">
                                      <Field
                                        type="date"
                                        id={`userSubPlans.${index}.startDate`}
                                        className={`form-control form-control-lg form-control-solid input-focus-border-line`}
                                        placeholder=""
                                        name={`userSubPlans.${index}.startDate`}
                                        value={userSubPlan.startDate}
                                        onChange={(e: any) => {
                                          setFieldValue(
                                            `userSubPlans.${index}`,
                                            {
                                              ...userSubPlan,
                                              startDate: moment(
                                                e.target.value
                                              ).format("yyyy-MM-DD"),
                                              endDate: getDueDate(
                                                e.target.value,
                                                userSubPlan.subscriptionPlanId,
                                                spData
                                              ),
                                            }
                                          );
                                        }}
                                      />
                                      <div className="fv-plugins-message-container">
                                        <ErrorMessage
                                          name={`userSubPlans.${index}.startDate`}
                                          component="div"
                                          className="fv-help-block"
                                        />
                                      </div>
                                    </div>
                                  </div>
                                  {/* End Date */}
                                  <div className="row mb-md-6">
                                    <label className="col-lg-4 col-form-label fw-bold fs-6 required">
                                      End Date
                                    </label>
                                    <div className="col-lg-8">
                                      <Field
                                        type="date"
                                        id={`userSubPlans.${index}.endDate`}
                                        className={`form-control form-control-lg form-control-solid input-focus-border-line`}
                                        placeholder=""
                                        name={`userSubPlans.${index}.endDate`}
                                        value={userSubPlan.endDate}
                                      />
                                      <div className="fv-plugins-message-container">
                                        <ErrorMessage
                                          name={`userSubPlans.${index}.endDate`}
                                          component="div"
                                          className="fv-help-block"
                                        />
                                      </div>
                                    </div>
                                  </div>
                                  {/* Other Details */}
                                  <div className="row  mb-md-6 mb-3">
                                    <label className="col-lg-4 col-form-label fw-bold fs-6">
                                      Other Details
                                    </label>
                                    <div className="col-lg-8">
                                      <Field
                                        as="textarea"
                                        className={`form-control form-control-lg form-control-solid input-focus-border-line`}
                                        placeholder="Other details"
                                        name={`userSubPlans.${index}.otherDetails`}
                                        id={`userSubPlans.${index}.otherDetails`}
                                      />
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </>
                      ))}
                  </>
                )}
              />
            </div>

            <div className="border-top p-sm-2 p-1">
              <div className="row mb-md-6 m-2 d-flex align-items-center justify-content-end">
                <div className="col-md-2 fs-5 text-dark fw-bold justify-content-end text-end">
                  Total
                </div>
                <div className="col-md-2 fs-5 text-dark fw-bold justify-content-end text-end">
                  {total}
                </div>
              </div>
              {gst?.map(
                (item) =>
                  (item.percentage > 0 || item.amount > 0) && (
                    <div className="row mb-md-6 m-2 d-flex align-items-center justify-content-end">
                      <div className="col-md-2 fs-5 text-dark fw-bold justify-content-end text-end">
                        GST ({item.percentage}%)
                      </div>
                      <div className="col-md-2 fs-5 text-dark fw-bold justify-content-end text-end">
                        {item.amount.toFixed(2)}
                      </div>
                    </div>
                  )
              )}
              <div className="row mb-md-6 m-2 d-flex align-items-center justify-content-end ">
                <div className="col-md-2 fs-5 text-dark fw-bold justify-content-end border-top pt-md-2 text-end">
                  Final Amount
                </div>
                <div className="col-md-2 fs-5 text-dark fw-bold justify-content-end border-top pt-md-2 text-end">
                  {(total + totalGst).toFixed(2)}
                </div>
              </div>
            </div>

            <div className="card-footer d-flex justify-content-end pt-6">
              {isEditing ? (
                <button
                  type="button"
                  className="btn btn-light me-5"
                  onClick={() => cancelFun()}
                >
                  Cancel
                </button>
              ) : null}
              <button
                type="button"
                className="btn btn-primary"
                disabled={isSubmitting}
                onClick={submitForm}
              >
                {isSubmitting ? PLEASE_WAIT : SUBMIT}
              </button>
            </div>
          </Form>
        );
      }}
    </Formik>
  );
};

const mapStateToProps = (state: any) => {
  return {
    pmLoading: state.PaymentMethodReducer.loading,
    pmData: state.PaymentMethodReducer.paymentMethods.data,
    pmError: state.PaymentMethodReducer.error,

    spLoading: state.subscriptionPlanReducer.loading,
    spData: state.subscriptionPlanReducer.plans,
    sperror: state.subscriptionPlanReducer.error,
  };
};

const mapDispatchToProps = (dispatch: any) => {
  return {
    addUserBill: (data: any, callback: any = () => {}) =>
      dispatch(addUserBillDetail(data, callback)),
    updateUserBill: (data: any, callback: any = () => {}) =>
      dispatch(updateUserBillDetail(data, callback)),

    getPaymentMethod: () => dispatch(getAllPaymentMethod()),
    getSubscriptionPlan: () => dispatch(getAllSubscriptionPlans()),
    getUserPlans: (userId: string = "") => dispatch(getUserPlanDetails(userId)),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(AddEditUserPlan);
