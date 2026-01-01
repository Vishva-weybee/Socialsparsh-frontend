import {
  GET_ACTIVE_PLAN,
  GET_AI_LOGS,
  GET_SUBSCRIPTION_PLAN,
} from "@src/app/helpers/config";
import axios, { AxiosResponse } from "axios";

export interface SubscriptionPlanData {
  label: string;
  value: string;
}
export interface SubPackageResponse {
  success: boolean;
  data: Packages[];
  message: any;
  error: Error;
}

export interface PackageIdResponse {
  success: boolean;
  data: Packages;
  message: any;
  error: Error;
}

export interface Packages {
  contact: string;
  renewalPlanId: null;
  isRenewal: boolean;
  id: number;
  name: string;
  description: any;
  price: number;
  validity: number;
  discountedPrice: number;
  validityType: string;
  planType: string;
  hsn: string;
  gst: string;
  popular: boolean;
  post: number;
  web: number;
  bot: number;
  card: number;
  campaign: any;
  whatsapp: any;
  isActive?: boolean;
  isDefault?: boolean;
}

export interface Error {
  errorCode: number;
  errorMessage: any;
}
export const fetchSubscriptions = () =>
  axios
    .get(`${GET_SUBSCRIPTION_PLAN}`)
    .then((response: AxiosResponse<SubPackageResponse>) => response.data);

export const fetchActivePackage = () =>
  axios
    .get(`${GET_ACTIVE_PLAN}`)
    .then((response: AxiosResponse<SubPackageResponse>) => response.data);

export const fetchSubscriptionById = (id: number) =>
  axios
    .get(`${GET_SUBSCRIPTION_PLAN}/${id}`)
    .then((response: AxiosResponse<PackageIdResponse>) => response.data);
