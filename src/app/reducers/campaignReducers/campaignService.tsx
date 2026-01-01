import { ITEMS_PER_PAGE_CAMPAIGN } from "@src/app/helpers/GlobalConstants";
import {
  CAMPAIGN_API_URL,
  CAMPAIGN_VISITOR_API_URL,
} from "@src/app/helpers/config";
import {
  getSearchQueryString,
  searchparam,
} from "@src/app/helpers/helperFunction";
import axios from "axios";
import moment from "moment";

export const AddNewCampaign = (data: any) => {
  const res = axios.post(`${CAMPAIGN_API_URL}`, data);
  return res;
};

export const GetAllCampaign = async (searchObj: any) => {
  const queryString = getSearchQueryString(searchObj);
  const res = await axios.get(
    `${CAMPAIGN_API_URL}?${queryString}PageSize=${ITEMS_PER_PAGE_CAMPAIGN}`
  );
  return res.data;
};

export const GetCampaignById = async (id: string) => {
  const res = await axios.get(`${CAMPAIGN_API_URL}/${id}`);
  return res.data;
};

export const DeleteCampaignById = async (id: string) => {
  const res = await axios.delete(`${CAMPAIGN_API_URL}/${id}`);
  return res.data;
};

export const GetCampaignVisitors = async (
  campaignId: string | Number,
  searchObj: searchparam
) => {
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
  const res = await axios.get(
    `${CAMPAIGN_VISITOR_API_URL}/${campaignId}/false?${queryString}`
  );
  return res.data;
};

export const exportCampaignVisitors = async (
  campaignId: any,
  searchObj: any
) => {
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
  const res = await axios.get(
    `${CAMPAIGN_VISITOR_API_URL}/${campaignId}/true?${queryString}`,
    {
      responseType: "blob",
    }
  );
  return res;
};
