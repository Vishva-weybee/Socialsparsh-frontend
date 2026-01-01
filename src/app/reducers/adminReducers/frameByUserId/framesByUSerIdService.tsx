import axios from "axios";
import {
  SOCIAL_FRAME_ALL_LAYOUT_API_ENDPOINT,
  SOCIAL_GET_ALL_FRAMES_PAGINATION,
  SOCIAL_GET_USERS_DATA_FOR_FRAME,
  SOCIAL_SET_DEFAULT_FRAME,
} from "../../../helpers/config";
import { SOCIAL_GET_ALL_USER } from "../../../helpers/config";
import { SOCIAL_SET_FRAME_TO_USER } from "../../../helpers/config";
import {
  getSearchQueryString,
  searchparam,
} from "@src/app/helpers/helperFunction";
import { ITEMS_PER_PAGE_FRAME } from "@src/app/helpers/GlobalConstants";

export const getFramesbyUserIdService = async () => {
  return axios.get(`${SOCIAL_FRAME_ALL_LAYOUT_API_ENDPOINT}/DownloadList`);
};

export const getFrameWithPagination = async (searchObj: searchparam) => {
  const quesyParam = getSearchQueryString(searchObj);
  return await axios.get(
    `${SOCIAL_GET_ALL_FRAMES_PAGINATION}?${quesyParam}PageSize=${ITEMS_PER_PAGE_FRAME}`
  );
};

export const getUserDataForFramePreviewService = async (frameId: number) => {
  return axios.get(`${SOCIAL_GET_USERS_DATA_FOR_FRAME}?frameId=${frameId}`);
};

export const setDefaultFrameService = async (frameId: number) => {
  return axios.post(`${SOCIAL_SET_DEFAULT_FRAME}/${frameId}`);
};

export const getAllUserListService = async () => {
  return axios.get(`${SOCIAL_GET_ALL_USER}`);
};

export const setFramesToUserService = async (data: any) => {
  return axios.post(`${SOCIAL_SET_FRAME_TO_USER}`, data);
};
