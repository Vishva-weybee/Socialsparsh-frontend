import { ADMIN_WEB_LOG, ADMIN_WEB_STATUS_UPDATE } from "@src/app/helpers/config";
import { getSearchQueryString } from "@src/app/helpers/helperFunction";
import axios, { AxiosResponse } from "axios";
import moment from "moment";
export interface WebLogResponse {
  success: boolean;
  data: WebLog;
  message: any;
  error: Error;
}

export interface WebLog {
  page_Number: number;
  page_Size: number;
  total_Record_Count: number;
  records: Record[];
  properties: any;
}

export interface Record {
  userName: string;
  companyName: string;
  domain?: string;
  isUserDomain?: boolean;
  IsPublishPending ?: boolean;
}

export interface Error {
  errorCode: number;
  errorMessage: any;
}

export const fetchWebLogTable = (searchObj: any) => {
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
    .get(`${ADMIN_WEB_LOG}?${queryString}`)
    .then((response: AxiosResponse<WebLogResponse>) => response.data);
};

export const updateWebsiteStatus = async (data : any) => {
  try {
    const response = await axios.post(`${ADMIN_WEB_STATUS_UPDATE}`, data);
    return response.data;
  } catch (error) {
    console.error("Error updating status:", error);
    throw error;
  }
};

