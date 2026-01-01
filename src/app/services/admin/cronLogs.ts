import { GET_CRON_LOGS, GET_CRON_TYPES } from "@src/app/helpers/config";
import {
  getSearchQueryString,
  searchparam,
} from "@src/app/helpers/helperFunction";
import axios, { AxiosResponse } from "axios";
import moment from "moment";

export interface cronRecords {
  cronType: string;
  startTime: Date | string;
  endTime: Date | string;
  response: string;
  isSuccess: boolean;
}

interface CronLogsResponse {
  data: cronRecords[];
  success: boolean;
  message: string | null;
  error: {
    errorCode: number;
    errorMessage: string;
  };
}

export const fetchCronLogs = (searchObj: searchparam) => {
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
    .get(`${GET_CRON_LOGS}?${queryString}`)
    .then((response: AxiosResponse<CronLogsResponse>) => response.data);
};

export const fetchCronType = () => {
  return axios
    .get(`${GET_CRON_TYPES}`)
    .then((response: AxiosResponse<CronLogsResponse>) => response.data);
};
