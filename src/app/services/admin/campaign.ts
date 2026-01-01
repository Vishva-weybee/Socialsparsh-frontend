import { ADMIN_CAMPAIGN_LOGS, ADMIN_CARD_LOGS } from "@src/app/helpers/config";
import { getSearchQueryString } from "@src/app/helpers/helperFunction";
import axios, { AxiosResponse } from "axios";
import moment from "moment";
export interface CampaignResponse {
  success: boolean;
  data: Data;
  message: any;
  error: Error;
}

export interface Data {
  page_Number: number;
  page_Size: number;
  total_Record_Count: number;
  records: Campaign[];
  properties: any;
}

export interface Campaign {
  id: number;
  companyName: string;
  userName: string;
  campaignName: string;
  bannerImage: any;
  bannerImagePath: any;
  url: string;
  visitorCount: number;
  waterMark: boolean;
  campaignImage: any;
  campaignImagePath: string;
  imageType: any;
  imageLength: any;
  imageHeight: any;
  imageX: any;
  imageY: any;
  isImageDisplay: boolean;
  txt1: any;
  txt2: any;
  txt3: any;
}

export interface Error {
  errorCode: number;
  errorMessage: any;
}

export const fetchCampLogTable = (searchObj: any) => {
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
    .get(`${ADMIN_CAMPAIGN_LOGS}?${queryString}`)
    .then((response: AxiosResponse<CampaignResponse>) => response.data);
};
