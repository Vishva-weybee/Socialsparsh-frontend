import { ADMIN_PAYMENT_LOG, ADMIN_PAYMENT_LOG_EXPORT, GET_AI_LOGS } from "@src/app/helpers/config";
import { getSearchQueryString } from "@src/app/helpers/helperFunction";
import axios, { AxiosResponse } from "axios";
import moment from "moment";
export interface PaymentLogResponse {
  success: boolean;
  data: Data;
  message: any;
  error: Error;
}
export interface Data {
  page_Number: number;
  page_Size: number;
  total_Record_Count: number;
  records: PaymentLog[];
  properties: any;
}

export interface PaymentLog {
  userName: string;
  companyName: string;
  createdDate: string;
  subscriptionPlanName?: string;
  price: number;
  paymentDetails: PaymentDetails;
  startDate: string;
  endDate: string;
}

export interface PaymentDetails {
  invoiceNumber?: string;
  isPaid: boolean;
  brandInformation: BrandInformation;
  invoiceDate: string;
  dueDate: string;
  tax: number;
  totalAmount: number;
  totalAmountInWords: string;
  transactionId?: string;
  paymentMethod?: string;
  paymentDate?: string;
}

export interface BrandInformation {
  id: number;
  companyLogo: any;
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
  userId: any;
  referralCode: any;
}
export interface PaymentLogHeader {
  status:string;
  companyName: string;
  userName:string;
  subscriptionPlanName:string;
  startDate :string;
  endDate :string;
  total :bigint;
  invoiceNumber :string;
  invoiceDate :string;
  paymentDate :string;
}
export interface Error {
  errorCode: number;
  errorMessage: any;
}
export const PaymentStatus =[
  {
    id : 0,
    name:'Unpaid'
  },
  {
    id : 1,
    name:'Paid'
  },
  {
    id : 2,
    name:'Canceled'
  }
]

export const CurrentPlanStatus = [
  {
    id : 0,
    name:'Active'
  },
  {
    id : 1,
    name:'Expired'
  },
  {
    id : 2,
    name:'Upcoming'
  },
]

// Helper function to check if a string is a valid date in the expected format
const isValidDate = (dateString:string) => {
  return moment(dateString, "DD-MM-YYYY", true).isValid();
};

// Recursive function to traverse and format dates within the object
const formatDatesInObject = (obj:any) => {
  const formattedObj:any = {};

  Object.keys(obj).forEach(key => {
    const value = obj[key];
    if (typeof value == 'string' && isValidDate(value)) {
      formattedObj[key] = moment(value, "DD-MM-YYYY HH:mm:ss").format("YYYY-MM-DD HH:mm:ss");
    } 
    else {
      formattedObj[key] = value;
    }
  });

  return formattedObj;
};

export const fetchPaymentLogTable = (searchObj: any) => {
  let newObj = formatDatesInObject(searchObj);
  
  const queryString = getSearchQueryString(newObj);
  return axios
    .get(`${ADMIN_PAYMENT_LOG}?${queryString}`)
    .then((response: AxiosResponse<PaymentLogResponse>) => response.data);
};

export const exportPaymentLogs = (searchObj: any) => {
  let newObj = formatDatesInObject(searchObj);
  const queryString = getSearchQueryString(newObj);
  return axios.get(`${ADMIN_PAYMENT_LOG_EXPORT}?${queryString}`, {
    responseType: "blob",
  });
};
