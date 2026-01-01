import { FC, useEffect } from "react";
import { connect } from "react-redux";
import "./component/styles/brandInformation.scss";
import {
  addBrandBillingAction,
  addBrandInfoAction,
  getBrandInfoAction,
} from "../../../../reducers/onBoardingReducers/onboardingAction";
import * as Yup from "yup";
import { Form, Formik } from "formik";
import Step1 from "../../onBoardingForm/Step1";
import {
  CANCEL,
  PLEASE_WAIT,
  SUBMIT,
} from "../../../../helpers/GlobalConstants";
import { useParams } from "react-router";
import { loginDetails } from "@src/app/reducers/authReducer/Login/loginAction";
import { showToastMessageSuccess } from "@src/app/helpers/helperFunction";
import AddUpdateBillingDetails from "../../profile/components/Billing/AddUpdateBillingDetails";
type Props = {
  getBrandInfo: Function;
  addBrandInfo: Function;
  addBillingInfo: Function;
  brandInfo: any;
  postBrandInforRes: any;
  setShowEdit: any;
  getLoginDetails: Function;
  isBillingDetails: boolean;
};

const BrandInformation: FC<Props> = ({
  setShowEdit,
  getBrandInfo,
  brandInfo,
  addBrandInfo,
  addBillingInfo,
  getLoginDetails,
  isBillingDetails = false
}) => {
  const { id } = useParams();
  useEffect(() => {
    if (id) {
      getBrandInfo(id);
    } else {
      getBrandInfo();
    }
  }, []);

  const validationSchema = Yup.object().shape({
    brandInfo: Yup.object().shape({
      companyName: Yup.string().required("Company Name is required"),
      email: Yup.string()
        .required("Email is required")
        .test("validateEmail", "Invalid email address", function (value) {
          const emailRegex =
            /^(([^<>()[\]\.,;:\s@\"]+(\.[^<>()[\]\.,;:\s@\"]+)*)|(\".+\"))@(([^<>()[\]\.,;:\s@\"]+\.)+[^<>()[\]\.,;:\s@\"]{2,})$/i;
          return emailRegex.test(value);
        }),
      mobileNumber: Yup.string().required("Public Mobile Number is required"),
      companyLogo: Yup.string().required("Company Logo is required"),
      businessType: Yup.string().required("Business Type is required"),
      address1: Yup.string().required("Address Line 1 is required"),
      address2: Yup.string().required("Address Line 2 is required"),
      address3: Yup.string().required("City, State, Pincode is required"),
    }),
  });

  const BillingValidationSchema = Yup.object().shape({
    brandInfo: Yup.object().shape({
      billingName: Yup.string().required("Billing Name is required"),
      gstNumber: Yup.string()
        .trim()
        .test("validateGST", "Incorrect GST number", function (value) {
          if (value != undefined || value != null) {
            var GST_VALID =
              /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;
            return GST_VALID.test(value);
          }
          return true;
        }),
    }),
  });

  const onSubmit = (values: any) => {
    if (isBillingDetails) {
      addBillingInfo(
        {
          id: values.brandInfo.id,
          billingName: values.brandInfo.billingName,
          gstNumber: values.brandInfo.gstNumber,
        },
        () => {
          setShowEdit(false);
          showToastMessageSuccess("Billing Details Submitted Successfully");
        },
        id && id
      );
    } else {
      addBrandInfo(
        {
          ...values.brandInfo,
          companyLogo: values.brandInfo.companyLogo.replace(
            "data:image/png;base64,",
            ""
          ),
        },
        () => {
          setShowEdit(false);
          showToastMessageSuccess("Company Details Submitted Successfully");
          if (
            values.brandInfo.businessType != brandInfo?.res?.data.businessType
          ) {
            getLoginDetails();
          }
        },
        id && id
      );
    }
  };

  return (
    <div className="card-body p-5">
      {brandInfo?.res?.data && (
        <Formik
          enableReinitialize
          initialValues={{
            brandInfo: {
              ...brandInfo?.res?.data,
              brandColor: `#${brandInfo?.res?.data?.brandColor}`,
              other:
                brandInfo?.res?.data.businessType !== "Product" &&
                brandInfo?.res?.data.businessType !== "Service"
                  ? "other"
                  : null,
              otherType:
                brandInfo?.res?.data.businessType !== "Product" &&
                brandInfo?.res?.data.businessType !== "Service"
                  ? brandInfo?.res?.data?.businessType
                  : "",
            },
          }}
          validationSchema={isBillingDetails ? BillingValidationSchema : validationSchema}
          onSubmit={(values: any) => onSubmit(values)}
        >
          {({ errors, values, setFieldValue, isSubmitting, touched }) => (
            <Form className="form">
              {isBillingDetails ?
                <AddUpdateBillingDetails
                  values={values}
                  touched={touched}
                  errors={errors}
                  setFieldValue={setFieldValue}
                  disableInput={false}
                /> :
                <Step1
                  values={values}
                  touched={touched}
                  errors={errors}
                  setFieldValue={setFieldValue}
                  disableInput={false}
                />
              }
              <div className="d-flex justify-content-end pt-6">
                <button
                  type="button"
                  className="btn btn-light me-4"
                  onClick={() => setShowEdit(false)}
                >
                  {CANCEL}
                </button>
                <button type="submit" className="btn btn-primary">
                  {!isSubmitting && SUBMIT}
                  {isSubmitting && (
                    <span
                      className="indicator-progress"
                      style={{ display: "block" }}
                    >
                      {PLEASE_WAIT}
                    </span>
                  )}
                </button>
              </div>
            </Form>
          )}
        </Formik>
      )}
    </div>
  );
};

const mapStateToProps = (state: any) => {
  return {
    brandInfo: state.addBrandInfoReducer,
    postBrandInforRes: state.addBrandInfoReducer,
  };
};

const mapDispatchToProps = (dispatch: any) => {
  return {
    getBrandInfo: (id?: any) => dispatch(getBrandInfoAction(id && id)),
    addBrandInfo: (data: any, callback: Function, id?: any) =>
      dispatch(addBrandInfoAction(data, callback, id && id)),
    addBillingInfo: (data: any, callback: Function, id?: any) =>
      dispatch(addBrandBillingAction(data, callback, id && id)),
    getLoginDetails: () => dispatch(loginDetails()),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(BrandInformation);
