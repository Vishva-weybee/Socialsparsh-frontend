import {
  ADD_SUBSCRIPTION_PLAN,
  CANCEL_SUBSCRIPTION_PLAN,
  DELETE_SUBSCRIPTION_PLAN,
  GET_USER_SUBSCRIPTION_PLAN,
  RENEW_SUBSCRIPTION_PLAN,
  UPDATE_PAYMENT_REMINDER,
  UPDATE_RENEWAL_REMINDER,
} from "@src/app/helpers/config";
import axios from "axios";

export interface BillDetailsResponse {
  success: boolean;
  data: BillDetails;
  error: Error;
}

export interface BillDetails {
  invoiceDate: string;
  paymentMethodId: string;
  paymentDate: string;
  status: string;
  isActive: boolean;
  apps: ModuleApps[];
  userSubPlans: any[];
  id: number;
  subscriptionPlanId: number;
  subscriptionPlanName: string;
  subscriptionPlanType: number;
  startDate: string;
  endDate: string;
  price: number;
  originalPrice: number;
  discountedPrice: number;
  gst: number;
  hsn: string;
  quantity: number;
  post?: number;
  postUsed?: number;
  web?: number;
  webUsed?: number;
  bot?: number;
  botUsed?: number;
  card?: number;
  cardUsed?: number;
  campaign?: number;
  campaignUsed?: number;
  taxAmount: number;
  totalAmount: number;
  otherDetails: string;
  automation?: number;
}

export interface ModuleApps {
  selected: boolean;
  app: any;
  name: any;
  assigned: string;
  used: string;
}

export interface Error {
  errorCode: number;
}

export const GetAllPlansByUserId = async (userId: string) => {
  const res = await axios.get(`${GET_USER_SUBSCRIPTION_PLAN}?userId=${userId}`);
  return res.data;
};

export const AddUserBillDetail = async (data: any) => {
  const res = await axios.post(`${ADD_SUBSCRIPTION_PLAN}`, data);
  return res;
};

export const UpdateUserBillDetail = async (data: any) => {
  const res = await axios.put(`${ADD_SUBSCRIPTION_PLAN}`, data);
  return res;
};

export const UpdateRenewalReminder = async (status: boolean, id: number) => {
  const res = await axios.put(`${UPDATE_RENEWAL_REMINDER}${status}/${id}`);
  return res;
};

export const UpdatePaymentReminder = async (status: boolean, id: number) => {
  const res = await axios.put(`${UPDATE_PAYMENT_REMINDER}${status}/${id}`);
  return res;
};

export const GetUserBillDetail = async (data: {
  userId?: string;
  id?: number;
}) => {
  const res = await axios.get(`${ADD_SUBSCRIPTION_PLAN}/${data.id}`, {
    params: { userId: data.userId },
  });
  return res.data.data;
};

export const DeleteUserBillDetail = async (planId: number) => {
  const res = await axios.delete(`${DELETE_SUBSCRIPTION_PLAN}/${planId}`);
  return res;
};

export const CancelUserBillDetailService = async (
  userId: string | undefined,
  planId: number
) => {
  const res = await axios.put(
    `${CANCEL_SUBSCRIPTION_PLAN}/${userId}/${planId}`
  );
  return res;
};

export const RenewalUserSubscriptionService = async (paymentLink: string) => {
  const res = await axios.get(`${RENEW_SUBSCRIPTION_PLAN}${paymentLink}`);
  return res?.data;
};
