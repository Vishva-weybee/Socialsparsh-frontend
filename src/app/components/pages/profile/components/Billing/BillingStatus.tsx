import Loader from "@src/app/components/commomComponent/common/Loader";
import { getUserPlanDetails } from "@src/app/reducers/billingReducer/billingAction";
import { useEffect, useState } from "react";
import { useLocation, useParams } from "react-router";

import { OnePlan } from "./OnePlan";
import { loginDetails } from "@src/app/reducers/authReducer/Login/loginAction";
import { useAppDispatch, useAppSelector } from "@src/app/hooks/hook";
import { DeleteAccount } from "../DeleteAccount/DeleteAccount";
import { useAuth } from "@src/app/components/auth";
import SelectPlans from "./SelectPlans";

export interface PlanModel {
  invoiceType: string;
  userSubPlans: PlanModel[];
  status: string;
  paymentLogId: string;
  paymentLink: string;
  invoiceNumber: null | string;
  subTotal: number;
  total: number;
  totalPaid: number;
  amountDue: number;
  id: number;
  userId: string;
  subscriptionPlanId: string | number;
  subscriptionPlanName?: string;
  subscriptionPlan?: string;
  price: number;
  paymentMethodId: string | number;
  paymentMethodName?: string;
  paymentDate: string;
  startDate: string;
  endDate: string;
  otherDetails: string;
  paymentStatus?: boolean;
  apps: any;
  isActive?: boolean;
  paymentDetails: PaymentDetails;
  isRenewalReminder:boolean;
  isPaymentReminder:boolean
}
export interface PaymentDetails {
  invoiceNumber: string;
  isPaid: boolean;
  brandInformation: BrandInformation;
  invoiceDate: string;
  dueDate: string;
  tax: number;
  totalAmount: number;
  totalAmountInWords: string;
  transactionId: string;
  paymentMethod: string;
  paymentDate: string;
}

export interface BrandInformation {
  id: number;
  companyLogo: any;
  companyName: any;
  email: any;
  mobileNumber: any;
  website: any;
  address1: string;
  address2: string;
  address3: string;
  gstNumber: string;
  businessType: any;
  siteOneLineDescription: any;
  primary_keyword: any[];
  secondary_keyword: any[];
  aiDesription: any;
  userId: any;
  referralCode: any;
}

const BillingStatus = () => {
  const { pathname } = useLocation();
  const { id } = useParams();
  const { currentUser } = useAuth();
  const [isUser, setIsUser] = useState(localStorage.getItem("role") === "User");
  const dispatch = useAppDispatch();

  const loading = useAppSelector((state: any) => state.billingDetailReducer.getBillLoading);
  const planDetails = useAppSelector((state: any) => state.billingDetailReducer.billDetails.data);
  const error = useAppSelector((state: any) => state.billingDetailReducer.getBillError);
  const details = useAppSelector((state: any) => state.loginDetailsReducer.data);
  useEffect(() => {
    setIsUser(localStorage.getItem("role") === "User");
  }, [currentUser]);
  useEffect(() => {
    dispatch(getUserPlanDetails(id || ""));
    if (!details) dispatch(loginDetails());
  }, []);

  if (loading) {
    return <Loader fullScreen />;
  }

  return (
    <div className="container-xxl">
      {isUser &&
        (details?.planType === "Demo" || details?.planType === null) && (
          <div className={`card mb-5 mb-xl-10`}>
            <div className="card-header p-sm-8 p-3 align-items-center">
              <div className="card-title m-0">
                <h3 className="fw-bold m-0">Subscription Plans</h3>
              </div>
            </div>
            <div className="p-sm-8 p-3">
              <SelectPlans details={details} isUser={isUser} />
            </div>
          </div>
        )}

      <div className={`card mb-5 mb-xl-10`}>
        <div className="card-header p-sm-8 p-3 align-items-center">
          <div className="card-title m-0">
            <h3 className="fw-bold m-0">My Subscriptions</h3>
          </div>
        </div>
        <div className="p-sm-8 p-3">
          {error ? (
            <div>{error}</div>
          ) : (
            <>
              {planDetails?.length > 0 &&
                planDetails?.map((plan: PlanModel, index: number) => {
                  return (
                    <div
                      className={`${
                        index < planDetails.length - 1 ? "mb-10" : ""
                      }`}
                      key={index}
                    >
                      <div className="accordion" id={`kt_accordion_${index}`}>
                        <OnePlan plan={plan} />
                      </div>
                    </div>
                  );
                })}
            </>
          )}
        </div>
      </div>
      {isUser && <DeleteAccount />}
    </div>
  );
};

export default BillingStatus;
