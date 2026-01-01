import axios from "axios";
import {
  BOT_GET_ALL_BOT_BY_USER,
  BOT_DELETE_BOT,
  EXPORT_BOT_LIST,
  BOT_GET_NAME,
  BOT_DEPLOY_ON_WEB,
  EXPORT_BOT_ALL_USER_LIST,
} from "../../../helpers/config";
import {
  getSearchQueryString,
  searchparam,
} from "@src/app/helpers/helperFunction";
import { ITEMS_PER_PAGE_BOT } from "@src/app/helpers/GlobalConstants";
import moment from "moment";

export const GetAllBotByUser = async (searchObj: searchparam) => {
  const queryString = getSearchQueryString(searchObj);
  const res = await axios.get(
    `${BOT_GET_ALL_BOT_BY_USER}?${queryString}PageSize=${ITEMS_PER_PAGE_BOT}`
  );
  return res.data.data;
};

export const DeleteBot = async (id: any) => {
  const res = await axios.delete(`${BOT_DELETE_BOT}${id}`);
  return res;
};

export const exportBotList = async (searchObj?: any) => {
  let newObj = searchObj;
  if (searchObj.EndDate) {
    newObj = {
      ...searchObj,
      StartDate: moment(searchObj.StartDate, "DD-MM-YYYY").format("YYYY-MM-DD"),
      EndDate: moment(searchObj.EndDate, "DD-MM-YYYY").format("YYYY-MM-DD"),
    };
  }
  const queryString = getSearchQueryString(newObj);
  const res = await axios.get(`${EXPORT_BOT_LIST}?${queryString}`, {
    responseType: "blob",
  });
  return res;
};

export const exportAllUserBotList = async (searchObj?: any) => {
  let newObj = searchObj;
  if (searchObj.EndDate) {
    newObj = {
      ...searchObj,
      StartDate: moment(searchObj.StartDate, "DD-MM-YYYY").format("YYYY-MM-DD"),
      EndDate: moment(searchObj.EndDate, "DD-MM-YYYY").format("YYYY-MM-DD"),
    };
  }
  const queryString = getSearchQueryString(newObj);
  const res = await axios.get(`${EXPORT_BOT_ALL_USER_LIST}?${queryString}`, {
    responseType: "blob",
  });
  return res;
};

export const GetBotName = async (botId: number) => {
  const res = await axios.get(`${BOT_GET_NAME}?botId=${botId}`);
  return res.data.data;
};

export const DeployOnWebService = async (
  botId: number,
  data: { String: string }
) => {
  const res = await axios.post(`${BOT_DEPLOY_ON_WEB}/${botId}`, data, {
    headers: { "Content-Type": "application/json" },
  });
  return res;
};
