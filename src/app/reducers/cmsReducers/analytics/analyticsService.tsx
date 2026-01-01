import axios from "axios";
import {
  CMS_CONTACT_EXPORT,
  CMS_FORM_RESPONSE,
  CMS_SUBSCRIBERS,
  CMS_SUBSCRIBERS_EXPORT,
} from "../../../helpers/config";
import {
  getSearchQueryString,
  searchparam,
} from "@src/app/helpers/helperFunction";
import moment from "moment";

export const getSubscribersService = async (searchObj: any) => {
  let newObj = searchObj;
  if (searchObj.EndDate) {
    newObj = {
      ...searchObj,
      StartDate: moment(searchObj.StartDate, "DD-MM-YYYY").format("YYYY-MM-DD"),
      EndDate: moment(searchObj.EndDate, "DD-MM-YYYY").format("YYYY-MM-DD"),
    };
  }
  const queryString = getSearchQueryString(newObj);
  return axios.get(`${CMS_SUBSCRIBERS}?${queryString}`);
};

export const getFormResponseService = async (searchObj: any) => {
  let newObj = searchObj;
  if (searchObj.EndDate) {
    newObj = {
      ...searchObj,
      StartDate: moment(searchObj.StartDate, "DD-MM-YYYY").format("YYYY-MM-DD"),
      EndDate: moment(searchObj.EndDate, "DD-MM-YYYY").format("YYYY-MM-DD"),
    };
  }
  const queryString = getSearchQueryString(newObj);
  return axios.get(`${CMS_FORM_RESPONSE}?${queryString}`);
};

export const exportWebSubscribers = async (searchObj: any) => {
  let newObj = searchObj;
  if (searchObj.EndDate) {
    newObj = {
      ...searchObj,
      StartDate: moment(searchObj.StartDate, "DD-MM-YYYY").format("YYYY-MM-DD"),
      EndDate: moment(searchObj.EndDate, "DD-MM-YYYY").format("YYYY-MM-DD"),
    };
  }
  const queryString = getSearchQueryString(newObj);
  const res = await axios.get(`${CMS_SUBSCRIBERS_EXPORT}?${queryString}`, {
    responseType: "blob",
  });
  return res;
};

export const exportWebContact = async (searchObj: any) => {
  let newObj = searchObj;
  if (searchObj.EndDate) {
    newObj = {
      ...searchObj,
      StartDate: moment(searchObj.StartDate, "DD-MM-YYYY").format("YYYY-MM-DD"),
      EndDate: moment(searchObj.EndDate, "DD-MM-YYYY").format("YYYY-MM-DD"),
    };
  }
  const queryString = getSearchQueryString(newObj);
  const res = await axios.get(`${CMS_CONTACT_EXPORT}?${queryString}`, {
    responseType: "blob",
  });
  return res;
};
