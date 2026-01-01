import { ADMIN_POST_LOG, ADMIN_WEB_UPDATE_LOG } from "@src/app/helpers/config";
import { getSearchQueryString } from "@src/app/helpers/helperFunction";
import axios, { AxiosResponse } from "axios";
import moment from "moment";

export interface AllUserPostResponse {
  success: boolean;
  data: Data;
  message: any;
  error: Error;
}

export interface Data {
  page_Number: number;
  page_Size: number;
  total_Record_Count: number;
  records: Record[];
  properties: any;
}

export interface Record {
  id: number;
  companyName: string;
  postImage: string;
  postStatus: number;
  status: string;
  date: string;
  createdDate: string;
}

export interface Error {
  errorCode: number;
  errorMessage: any;
}
export const fetchAllUsersPosts = ({ searchObj, isWeb }: any) => {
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
    .get(`${isWeb ? ADMIN_WEB_UPDATE_LOG : ADMIN_POST_LOG}?${queryString}`)
    .then((response: AxiosResponse<AllUserPostResponse>) => response.data);
};
