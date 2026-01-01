import axios from "axios";
import { ErrorMessage, Field, Formik } from "formik";
import { Fragment, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { useMutation } from "@tanstack/react-query";
import { Title } from "@src/app/components/commomComponent/common/Title";
import { PLEASE_WAIT } from "@src/app/helpers/GlobalConstants";
import {
  PACKAGE_MASTER,
  SOCIAL_PACKAGE_LIST,
} from "@src/app/helpers/RoutesConstant";
import { GET_SUBSCRIPTION_PLAN } from "@src/app/helpers/config";
import { appsInfo } from "@src/app/helpers/globalVariables";
import { adminRelativePath } from "@src/app/helpers/relativePath";
import * as yup from "yup";
import { customizeShowToastMessageSuccess } from "@src/app/helpers/helperFunction";
import { useFetchSubscriptionPackageByIdQuery } from "@src/app/hooks/queries/common";
import { connect } from "react-redux";
import { getAllSubscriptionPlans } from "@src/app/reducers/subscriptionPlans/subscriptionPlanAction";
interface FormValues {
  name: string;
  validityType: string;
  validity: number;
  planType: string;
  renewalPlanId: any;
  price: number;
  gst: string;
  discountedPrice: number;
  hsn: string;
  description: string;
  isActive: string | boolean;
  post: number | "";

  web: number | "";
  bot: number | "";
  card: number | "";
  campaign: number | "";
  whatsapp: number | "";
  automation: number | "";
}
let schema = yup.object().shape({
  name: yup.string().required("Name is Required"),
  validityType: yup.string().required("Validity Type is Required"),
  planType: yup.string().required("Plan Type is Required"),
  validity: yup.number().when("validityType", {
    is: (validityType: string) => {
      return validityType !== "na";
    }, // alternatively: (isBig, isSpecial) => isBig && isSpecial
    then: (schema) =>
      schema
        .required("Validity is Required")
        .positive("Validity must be greater than 0")
        .integer(),
  }),
  price: yup
    .number()
    .required("Price is Required")
    // .positive("Price must be greater than 0")
    .integer(),
});

interface props {
  spData: any;
  getSubscriptionPlan: Function;
}

const AddPackage: React.FC<props> = ({ spData, getSubscriptionPlan }) => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { data } = useFetchSubscriptionPackageByIdQuery(
    Number(id),
    id ? true : false
  );
  const [renewalOption, setRenewalOption] = useState<any[]>();

  useEffect(() => {
    getSubscriptionPlan();
  }, [getSubscriptionPlan]);

  useEffect(() => {
    if (spData && spData.plans && !spData.loading && spData.plans.data) {
      setRenewalOption(
        spData.plans.data.map((plan: any) => ({
          value: plan.id,
          label: plan.name,
        }))
      );
    }
  }, [spData]);

  const mutation = useMutation({
    mutationFn: (values: FormValues) => {
      if (id) {
        return axios.put(`${GET_SUBSCRIPTION_PLAN}`, { ...values, id: id });
      } else {
        return axios.post(GET_SUBSCRIPTION_PLAN, values);
      }
    },
    onSuccess: (data: any) => {
      if (data.data.success) {
        navigate(adminRelativePath(PACKAGE_MASTER));
        customizeShowToastMessageSuccess(
          id ? "Package updated successfully" : "Package created successfully"
        );
      }
    },
  });

  return (
    <div className="app-container">
      <Title
        titleName={`${id ? "Edit" : "Add"} Package`}
        breadcrumbClass="d-none"
        path={adminRelativePath(PACKAGE_MASTER)}
      />

      <div id="kt_account_profile_details" className="card collapse show">
        <Formik
          initialValues={
            id && data?.data
              ? {
                  name: data?.data?.name || "",
                  validityType: data?.data?.validityType.toLowerCase() || "",
                  planType: data?.data?.planType.toLowerCase() || "",
                  validity: data?.data?.validity || 0,
                  price: data?.data?.price || 0,
                  discountedPrice: data?.data?.discountedPrice || 0,
                  hsn: data?.data?.hsn || "",
                  gst: data?.data?.gst || "",
                  popular:
                    data?.data?.popular !== undefined
                      ? data?.data?.popular
                      : false,
                  description: data?.data?.description || "",
                  isActive:
                    data?.data?.isActive !== undefined
                      ? data?.data?.isActive
                      : false,
                  post: data?.data?.post || "",
                  web: data?.data?.web || "",
                  bot: data?.data?.bot || "",
                  card: data?.data?.card || "",
                  campaign: data?.data?.campaign || "",
                  whatsapp: data?.data?.whatsapp || "",
                  automation: data?.data?.automation || "",
                  isDefault: data?.data?.isDefault || false,
                  isRenewal: data?.data?.isRenewal || false,
                  renewalPlanId: data?.data?.renewalPlanId || "",
                }
              : {
                  name: "",
                  validityType: "",
                  planType: "",
                  validity: 0,
                  price: 0,
                  discountedPrice: 0,
                  hsn: "",
                  gst: "",
                  popular: false,
                  description: "",
                  isActive: false,
                  post: "",
                  web: "",
                  bot: "",
                  card: "",
                  campaign: "",
                  whatsapp: "",
                  automation: "",
                  isDefault: false,
                  isRenewal: false,
                  renewalPlanId: "",
                }
          }
          onSubmit={(values: FormValues, actions) => {
            mutation.mutate({
              ...values,
              isActive: values.isActive,
            });
          }}
          enableReinitialize={true}
          validationSchema={schema}
        >
          {({
            handleSubmit,
            handleChange,
            setFieldValue,
            errors,
            isSubmitting,
            touched,
            values,
          }) => {
            return (
              <form className="form" onSubmit={handleSubmit}>
                <div className="card-body p-9">
                  <div className="row mb-6">
                    <label className="col-lg-2 col-form-label fw-bold fs-6 required">
                      Name
                    </label>

                    <div className="col-lg-10 fv-row">
                      <Field
                        type="text"
                        id="name"
                        className={`form-control form-control-lg form-control-solid input-focus-border-line ${
                          touched["name"] &&
                          errors["name"] &&
                          "is-invalid inValidBorder"
                        }`}
                        placeholder="Name"
                        name="name"
                        disabled={isSubmitting}
                      />
                      <ErrorMessage
                        name="name"
                        component="div"
                        className="errorMsg"
                      />
                    </div>
                  </div>
                  <div className="row mb-6">
                    <label className="col-lg-2 col-form-label fw-bold fs-6 required">
                      Type
                    </label>

                    <div className="col-lg-4 fv-row">
                      <Field
                        as="select"
                        name="validityType"
                        id="validityType"
                        className={`form-select form-select-solid form-control-lg  input-focus-border-line ${
                          touched["validityType"] &&
                          errors["validityType"] &&
                          "is-invalid inValidBorder"
                        }`}
                        onChange={(e: any) => {
                          handleChange(e);
                          if (e.target.value == "0") {
                            setFieldValue("validity", "0");
                          }
                        }}
                      >
                        <option selected disabled value={""}>
                          Select Type
                        </option>
                        <option value={"na"}>NA</option>
                        <option value={"monthly"}>Monthly</option>
                        <option value={"yearly"}>Yearly</option>
                        <option value={"daily"}>Daily</option>
                      </Field>
                      <ErrorMessage
                        name="validityType"
                        component="div"
                        className="errorMsg"
                      />
                    </div>
                    <label className="col-lg-2 col-form-label fw-bold fs-6 required">
                      Plan Type
                    </label>

                    <div className="col-lg-4 fv-row">
                      <Field
                        as="select"
                        name="planType"
                        id="planType"
                        className={`form-select form-select-solid form-control-lg  input-focus-border-line ${
                          touched["planType"] &&
                          errors["planType"] &&
                          "is-invalid inValidBorder"
                        }`}
                        onChange={handleChange}
                      >
                        <option selected disabled value={""}>
                          Select Plan Type
                        </option>
                        <option value={"package"}>Package</option>
                        <option value={"demo"}>Demo</option>
                        <option value={"addon"}>AddOn</option>
                      </Field>
                      <ErrorMessage
                        name="validityType"
                        component="div"
                        className="errorMsg"
                      />
                    </div>
                  </div>
                  <div className="row mb-6">
                    <label className="col-lg-2 col-form-label fw-bold fs-6 required">
                      Validity
                    </label>

                    <div className="col-lg-4 fv-row">
                      <Field
                        type="number"
                        id="validity"
                        className={`form-control form-control-lg form-control-solid input-focus-border-line ${
                          touched["validity"] &&
                          errors["validity"] &&
                          "is-invalid inValidBorder"
                        }`}
                        placeholder="Validity"
                        name="validity"
                        disabled={isSubmitting || values.validityType === "0"}
                      />
                      <ErrorMessage
                        name="validity"
                        component="div"
                        className="errorMsg"
                      />
                    </div>
                    <label className="col-lg-2 col-form-label fw-bold fs-6 required">
                      GST (%)
                    </label>

                    <div className="col-lg-4 fv-row">
                      <Field
                        type="number"
                        id="gst"
                        className={`form-control form-control-lg form-control-solid input-focus-border-line ${
                          touched["gst"] &&
                          errors["gst"] &&
                          "is-invalid inValidBorder"
                        }`}
                        placeholder="GST"
                        name="gst"
                        disabled={isSubmitting}
                      />
                      <ErrorMessage
                        name="price"
                        component="div"
                        className="errorMsg"
                      />
                    </div>
                  </div>
                  <div className="row mb-6">
                    <label className="col-lg-2 col-form-label fw-bold fs-6">
                      HSN
                    </label>
                    <div className="col-lg-4 fv-row">
                      <Field
                        type="text"
                        id="hsn"
                        className={`form-control form-control-lg form-control-solid input-focus-border-line ${
                          touched["hsn"] &&
                          errors["hsn"] &&
                          "is-invalid inValidBorder"
                        }`}
                        placeholder="HSN"
                        name="hsn"
                        disabled={isSubmitting}
                      />
                      <ErrorMessage
                        name="hsn"
                        component="div"
                        className="errorMsg"
                      />
                    </div>
                    <label className="col-lg-2 col-form-label fw-bold fs-6 required">
                      Renewal Plan
                    </label>

                    <div className="col-lg-4 fv-row">
                      <Field
                        as="select"
                        name="renewalPlanId"
                        id="renewalPlanId"
                        className={`form-select form-select-solid form-control-lg  input-focus-border-line ${
                          touched["renewalPlanId"] &&
                          errors["renewalPlanId"] &&
                          "is-invalid inValidBorder"
                        }`}
                        onChange={handleChange}
                      >
                        <option selected value="">
                          Select Renewal Plan
                        </option>
                        {renewalOption &&
                          renewalOption.length > 0 &&
                          renewalOption.map((option) => (
                            <option key={option.value} value={option.value}>
                              {option.label}
                            </option>
                          ))}
                      </Field>
                      <ErrorMessage
                        name="validityType"
                        component="div"
                        className="errorMsg"
                      />
                    </div>
                  </div>
                  <div className="row mb-6">
                    <label className="col-lg-2 col-form-label fw-bold fs-6">
                      Popular
                    </label>
                    <div className="col-lg-2 fv-row p-4">
                      <div className="form-check form-switch">
                        <Field
                          type="checkbox"
                          id="Popular"
                          className={`form-check-input`}
                          name="popular"
                        />
                      </div>
                    </div>

                    {/* <label className="col-lg-1 col-form-label fw-bold fs-6">
                      Active
                    </label>
                    <div className="col-lg-1 fv-row p-4">
                      <div className="form-check form-switch">
                        <Field
                          type="checkbox"
                          id="isActive"
                          className={`form-check-input`}
                          name="isActive"
                          disabled={isSubmitting}
                        />
                      </div>
                    </div> */}
                    <label className="col-lg-1 col-form-label fw-bold fs-6">
                      Default
                    </label>
                    <div className="col-lg-1 fv-row p-4">
                      <div className="form-check form-switch">
                        <Field
                          type="checkbox"
                          id="isDefault"
                          className={`form-check-input`}
                          name="isDefault"
                          disabled={isSubmitting}
                        />
                      </div>
                    </div>
                    <label className="col-lg-2 col-form-label fw-bold fs-6">
                      Renewal
                    </label>
                    <div className="col-lg-2 fv-row p-4">
                      <div className="form-check form-switch">
                        <Field
                          type="checkbox"
                          id="isRenewal"
                          className={`form-check-input`}
                          name="isRenewal"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="row mb-6">
                    <label className="col-lg-2 col-form-label fw-bold fs-6 required">
                      Price
                    </label>

                    <div className="col-lg-4 fv-row">
                      <Field
                        type="number"
                        id="price"
                        className={`form-control form-control-lg form-control-solid input-focus-border-line ${
                          touched["price"] &&
                          errors["price"] &&
                          "is-invalid inValidBorder"
                        }`}
                        placeholder="Price"
                        name="price"
                        disabled={isSubmitting}
                      />
                      <ErrorMessage
                        name="price"
                        component="div"
                        className="errorMsg"
                      />
                    </div>
                    <label className="col-lg-2 col-form-label fw-bold fs-6 required">
                      Discounted Price
                    </label>

                    <div className="col-lg-4 fv-row">
                      <Field
                        type="number"
                        id="discountedPrice"
                        className={`form-control form-control-lg form-control-solid input-focus-border-line ${
                          touched["discountedPrice"] &&
                          errors["discountedPrice"] &&
                          "is-invalid inValidBorder"
                        }`}
                        placeholder="Discounted Price"
                        name="discountedPrice"
                        disabled={isSubmitting}
                      />
                      <ErrorMessage
                        name="discountedPrice"
                        component="div"
                        className="errorMsg"
                      />
                    </div>
                  </div>
                  <div className="row mb-6">
                    <label className="col-lg-2 col-form-label fw-bold fs-6">
                      Description
                    </label>

                    <div className="col-lg-10 fv-row">
                      <textarea
                        id="description"
                        className={`form-control form-control-lg form-control-solid input-focus-border-line ${
                          touched["description"] &&
                          errors["description"] &&
                          "is-invalid inValidBorder"
                        }`}
                        onChange={handleChange}
                        placeholder="Description"
                        name="description"
                        disabled={isSubmitting}
                        value={values.description}
                      ></textarea>
                      <ErrorMessage
                        name="description"
                        component="div"
                        className="errorMsg"
                      />
                    </div>
                  </div>

                  <div className="row ">
                    {appsInfo.map((app, index) => (
                      <Fragment key={index}>
                        <label className="col-lg-2 col-form-label fw-bold fs-6 mb-6">
                          {app.name}
                        </label>

                        <div className="col-lg-2 fv-row mb-6">
                          <Field
                            type="number"
                            id={app.app}
                            className={`form-control form-control-lg form-control-solid input-focus-border-line`}
                            placeholder={`${app.name}`}
                            name={app.app}
                            disabled={isSubmitting}
                          />
                        </div>
                      </Fragment>
                    ))}
                  </div>
                </div>
                <div className="card-footer">
                  <div className="d-flex justify-content-end gap-3">
                    <button
                      type="reset"
                      className="btn btn-light btn-active-light-primary"
                      disabled={isSubmitting}
                      onClick={() =>
                        navigate(adminRelativePath(`${SOCIAL_PACKAGE_LIST}`))
                      }
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="btn btn-primary"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? PLEASE_WAIT : "Submit"}
                    </button>
                  </div>
                </div>
              </form>
            );
          }}
        </Formik>
      </div>
    </div>
  );
};

const mapStateToProps = (state: any) => {
  return {
    // spLoading: state.subscriptionPlanReducer.loading,
    // spData: state.subscriptionPlanReducer.plans,
    // sperror: state.subscriptionPlanReducer.error,
    spData: state.subscriptionPlanReducer,
  };
};

const mapDispatchToProps = (dispatch: any) => {
  return {
    getSubscriptionPlan: () => dispatch(getAllSubscriptionPlans()),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(AddPackage);
