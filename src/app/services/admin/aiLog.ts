import { GET_AI_LOGS } from "@src/app/helpers/config";
import { getSearchQueryString } from "@src/app/helpers/helperFunction";
import axios, { AxiosResponse } from "axios";
import moment from "moment";
export interface AILogResponse {
  success: boolean;
  data: Data;
  message: any;
  error: Error;
}

export interface Data {
  page_Number: number;
  page_Size: number;
  total_Record_Count: number;
  records: ChatBody[];
  properties: any;
}

export interface ChatBody {
  id: number;
  userId: string;
  userName: string;
  type: number;
  requestTime: string;
  requestBody: string;
  forwardTime: string;
  forwardBody: string;
  responseTime: string;
  responseContent: string;
  isSuccess: boolean;
  companyName: string;
}

export interface Error {
  errorCode: number;
  errorMessage: any;
}
export const fetchAILogs = (pageParam: number) =>
  axios
    .get(`${GET_AI_LOGS}?PageNumber=${pageParam}`)
    .then((response: AxiosResponse<AILogResponse>) => response.data);

export const fetchAILogTable = (searchObj: any) => {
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
    .get(`${GET_AI_LOGS}?${queryString}`)
    .then((response: AxiosResponse<AILogResponse>) => response.data);
};
