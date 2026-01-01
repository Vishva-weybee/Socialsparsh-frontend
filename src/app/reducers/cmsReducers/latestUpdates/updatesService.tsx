import axios from "axios";
import { CMS_POST_UPDATES, SOCIAL_POSTS_LIST } from "../../../helpers/config";
import {
  getSearchQueryString,
  searchparam,
} from "@src/app/helpers/helperFunction";
import { ITEMS_PER_PAGE_POST_UPDATE } from "@src/app/helpers/GlobalConstants";

export const getUpdatesService = async (searchObj: searchparam) => {
  const queryString = getSearchQueryString(searchObj);
  return axios.get(
    `${SOCIAL_POSTS_LIST}/web?${queryString}PageSize=${ITEMS_PER_PAGE_POST_UPDATE}`
  );
};

export const addUpdatesService = async (userData: any) => {
  return axios.post(`${CMS_POST_UPDATES}`, userData);
};
