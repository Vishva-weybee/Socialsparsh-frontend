import axios from "axios";
import {
  BOT_DELETE_VISITOR_BY_BOT,
  BOT_GET_LEAD_MESSAGE_BY_BOT,
  BOT_GET_VISITOR_BY_BOT,
  BOT_GET_VISITOR_BY_USER,
  BOT_VISITOR_CONVO,
} from "../../../helpers/config";
import { getSearchQueryString } from "../../../helpers/helperFunction";
import moment from "moment";

export const GetAllVisitorByBot = async (searchObj: any) => {
  let newObj = searchObj;
  if (searchObj.EndDate) {
    newObj = {
      ...searchObj,
      StartDate: moment(searchObj.StartDate, "DD-MM-YYYY").format("YYYY-MM-DD"),
      EndDate: moment(searchObj.EndDate, "DD-MM-YYYY").format("YYYY-MM-DD"),
    };
  }
  const queryString = getSearchQueryString(newObj);
  const res = await axios.get(`${BOT_GET_VISITOR_BY_BOT}?${queryString}`);
  return res;
};

export const GetAllVisitorByUser = async (searchObj: any, userId: string) => {
  const queryString = getSearchQueryString(searchObj);
  const res = await axios.get(
    `${BOT_GET_VISITOR_BY_USER}?UserId=${userId}&${queryString}`
  );
  return res;
};

export const GetAllLeadMessagesByBot = async (botId: string | number) => {
  const res = await axios.get(`${BOT_GET_LEAD_MESSAGE_BY_BOT}${botId}`);
  return res;
};

export const DeleteVisitorByBot = async (botId: number) => {
  const res = await axios.delete(`${BOT_DELETE_VISITOR_BY_BOT}${botId}`);
  return res;
}

export const GetVisitorConvo = async (searchObj: any) => {
  const queryString = getSearchQueryString(searchObj);
  const res = await axios.get(`${BOT_VISITOR_CONVO}?${queryString}`);
  return res;
};
