import axios from "axios";
import { GET_SUBSCRIPTION_INVOICE } from "../../helpers/config";

export interface Root {
  success: boolean;
  data: InvoiceDataInterface;
  message: string;
  error: Error;
}

export interface InvoiceDataInterface {
  invoiceNumber: string;
  invoiceType: string;

  dueDate: string;
  brandInformation: BrandInformation;
  transactionId: string;
  subTotal: number;
  total: number;
  totalPaid: number;
  amountDue: number;
  totalAmountInWords: string;
  invoiceDate: string;
  paymentLink?: string;
  paymentLogId?: number;
  paymentMethod: string;
  paymentMethodId: number;
  paymentDate: string;
  status: string;
  isActive: boolean;
  apps: any[];
  userSubPlans: UserSubPlan[];
  id: number;
  userId: any;
  subscriptionPlanId: number;
  subscriptionPlanName: string;
  subscriptionPlanType: number;
  startDate: string;
  endDate: string;
  price: number;
  originalPrice: number;
  discountedPrice: number;
  gst: number;
  quantity: number;
  post: number;
  postUsed: number;
  web: number;
  webUsed: number;
  bot: any;
  botUsed: number;
  card: any;
  cardUsed: number;
  campaign: any;
  campaignUsed: number;
  taxAmount: number;
  totalAmount: number;
  otherDetails: string;
}

export interface BrandInformation {
  id: number;
  companyLogo: any;
  userName: any;
  companyName: string;
  email: any;
  mobileNumber: string;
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
  brandColor: any;
  userId: any;
  referralCode: any;
}

export interface UserSubPlan {
  id: number;
  userId: any;
  subscriptionPlanId: number;
  subscriptionPlanName: string;
  subscriptionPlanType: number;
  startDate: string;
  endDate: string;
  price: number;
  originalPrice: number;
  discountedPrice: number;
  gst: number;
  quantity: number;
  post: number;
  postUsed: number;
  web: number;
  webUsed: number;
  bot: any;
  botUsed: number;
  card: any;
  cardUsed: number;
  campaign: any;
  campaignUsed: number;
  taxAmount: number;
  totalAmount: number;
  otherDetails: any;
}

export interface Error {
  errorCode: number;
  errorMessage: any;
}
export const getInvoice = (PlanId: number, userId?: string) => {
  return axios.get(
    GET_SUBSCRIPTION_INVOICE.replace("{userPlanId}", PlanId + ""),
    {
      params: userId
        ? {
            userId: userId,
          }
        : null,
    }
  );
};
