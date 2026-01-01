import { ADMIN_BOT_LOGS, ADMIN_WEB_LOG } from "@src/app/helpers/config";
import { getSearchQueryString } from "@src/app/helpers/helperFunction";
import axios, { AxiosResponse } from "axios";
import moment from "moment";
export interface BotLogResponse {
  success: boolean;
  data: Data;
  message: any;
  error: Error;
}

export interface Data {
  page_Number: number;
  page_Size: number;
  total_Record_Count: number;
  records: BotLog[];
  properties: any;
}

export interface BotLog {
  id: number;
  companyName: string;
  userName: string;
  name: string;
  colour: string;
  avatar: string;
  visitorCount: number;
  createdDate: string;
  isWhatsAppConnected?: boolean;
}

export interface Error {
  errorCode: number;
  errorMessage: any;
}

export const fetchBotLogTable = (searchObj: any) => {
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
    .get(`${ADMIN_BOT_LOGS}?${queryString}`)
    .then((response: AxiosResponse<BotLogResponse>) => response.data);
};
