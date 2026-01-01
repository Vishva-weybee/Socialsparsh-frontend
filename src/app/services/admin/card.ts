import { ADMIN_CARD_LOGS } from "@src/app/helpers/config";
import { getSearchQueryString } from "@src/app/helpers/helperFunction";
import axios, { AxiosResponse } from "axios";
import moment from "moment";
export interface CardLogResponse {
  success: boolean;
  data: Data;
  message: any;
  error: Error;
}

export interface Data {
  page_Number: number;
  page_Size: number;
  total_Record_Count: number;
  records: CardLog[];
  properties: any;
}

export interface CardLog {
  businessName: string;
  userName: string;
  id: number;
  cardName: string;
  visitorCount?: number;
  firstName: string;
  lastName: string;
  phoneNumber: string;
  whatsappNumber: any;
  email: string;
  companyName: string;
  companyEmail: string;
  companyPhoneNumber: string;
  designation: any;
  businessAddress: string;
  logoURL: string;
  logoSize: number;
  website?: string;
  businessDescription: string;
  colorCode: string;
  isBusinessCard: boolean;
  fonts: any;
  theme: number;
  htmlURL: string;
  socialMediaLinks: SocialMediaLink[];
  showBusinessInfo: boolean;
  showPersonalInfo: boolean;
  secondaryFont: string;
  secondaryColor: string;
  createdDate: string;
  parentCardId:number | null;
}

export interface SocialMediaLink {
  id: number;
  cardDetailsId: number;
  type: number;
  link: string;
}

export interface Error {
  errorCode: number;
  errorMessage: any;
}

export const fetchCardLogTable = (searchObj: any) => {
  let newObj = searchObj;
  if (searchObj.EndDate) {
    newObj = {
      ...searchObj,
      StartDate: moment(searchObj.StartDate, "DD-MM-YYYY HH:mm:ss").format(
        "YYYY-MM-DD HH:mm:ss"
      ),
      EndDate: moment(searchObj.EndDate, "DD-MM-YYYY HH:mm:ss").format(
        "YYYY-MM-DD HH:mm:ss"
      ),
    };
  }
  const queryString = getSearchQueryString(newObj);
  return axios
    .get(`${ADMIN_CARD_LOGS}?${queryString}`)
    .then((response: AxiosResponse<CardLogResponse>) => response.data);
};
