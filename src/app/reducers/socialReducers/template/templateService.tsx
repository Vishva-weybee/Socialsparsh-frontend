import axios from "axios";
import {
  NFC_DOWNLOAD_FRAME,
  NFC_FONT_API_ENDPOINT,
  NFC_FRAME_LAYOUT_POST_ENDPOINT,
  SOCIAL_ALL_CATEGORY_API_ENDPOINT,
  SOCIAL_ALL_COLOURS_API_ENDPOINT,
  SOCIAL_ALL_LANGUAGE_API_ENDPOINT,
  SOCIAL_ALL_SUB_CATEGORY_API_ENDPOINT,
  SOCIAL_ALL_TAG_API_ENDPOINT,
  SOCIAL_ASSIGN_FRAME,
  SOCIAL_ASSIGN_USER_FRAME,
  SOCIAL_DOWNLOAD_FRAME_ALL_LAYOUT_API_ENDPOINT,
  SOCIAL_FONT_API_ENDPOINT,
  SOCIAL_FRAME_ALL_LAYOUT_API_ENDPOINT,
  SOCIAL_FRAME_LAYOUT_API_ENDPOINT,
  SOCIAL_FRAME_LAYOUT_POST_ENDPOINT,
  SOCIAL_NFC_FRAME_LAYOUT_API_ENDPOINT,
  SOCIAL_SELECTED_SUB_CATEGORY_API_ENDPOINT,
  SOCIAL_TEMPLATE_API_ENDPOINT,
  SOCIAL_TEMPLATE_FIELD_API_ENDPOINT,
} from "../../../helpers/config";
import { getSearchQueryString } from "../../../helpers/helperFunction";
import { searchparam } from "../../../helpers/helperFunction";

export const addTemplateService = async (formData: object) => {
  return axios.post(SOCIAL_TEMPLATE_API_ENDPOINT, formData);
};

export const viewTemplateService = async (searchObj: searchparam) => {
  const queryString = getSearchQueryString(searchObj);
  return axios.get(`${SOCIAL_TEMPLATE_API_ENDPOINT}?${queryString}`);
};

export const getTemplateService = async (id: number) => {
  return axios.get(`${SOCIAL_TEMPLATE_API_ENDPOINT}/${id}`);
};

export const updateTemplateService = async (formData: object, id: number) => {
  return axios.put(`${SOCIAL_TEMPLATE_API_ENDPOINT}/${id}`, formData);
};

export const updateTemplateStatusService = async (
  formData: object,
  id: number
) => {
  return axios.put(`${SOCIAL_TEMPLATE_API_ENDPOINT}/${id}/UpdateStatus`, {
    ...formData,
  });
};

export const getActiveTagService = async () => {
  return axios.get(SOCIAL_ALL_TAG_API_ENDPOINT);
};

export const getActiveCategoryService = async () => {
  return axios.get(SOCIAL_ALL_CATEGORY_API_ENDPOINT);
};

export const getActiveSubCategoryService = async () => {
  return axios.get(SOCIAL_ALL_SUB_CATEGORY_API_ENDPOINT);
};

export const getSelectedSubCategoryService = async (ids: string) => {
  return axios.get(`${SOCIAL_SELECTED_SUB_CATEGORY_API_ENDPOINT}/${ids}`);
};

export const getAllLanguagesService = async () => {
  return axios.get(SOCIAL_ALL_LANGUAGE_API_ENDPOINT);
};

export const getAllColoursService = async () => {
  return axios.get(SOCIAL_ALL_COLOURS_API_ENDPOINT);
};

export const getTemplateLayoutService = async () => {
  return axios.get(SOCIAL_TEMPLATE_FIELD_API_ENDPOINT);
};

export const getActiveTemplateLayoutService = async (queryString: any) => {
  return axios.get(`${SOCIAL_TEMPLATE_FIELD_API_ENDPOINT}?${queryString}`);
};
export const getTemplateLayoutBYIdService = async (id: any) => {
  // return axios.get(`${SOCIAL_FRAME_ALL_LAYOUT_API_ENDPOINT}/${id}`);
  return axios.get(`${SOCIAL_FRAME_LAYOUT_POST_ENDPOINT}/frame/${id}`);
};

export const getNFCTemplateLayoutBYIdService = async (id: any) => {
  // return axios.get(`${SOCIAL_FRAME_ALL_LAYOUT_API_ENDPOINT}/${id}`);
  return axios.get(`${NFC_FRAME_LAYOUT_POST_ENDPOINT}/frame/${id}`);
};


export const getDownloadedTemplateLayoutBYIdService = async (id: any) => {
  return axios.get(`${SOCIAL_DOWNLOAD_FRAME_ALL_LAYOUT_API_ENDPOINT}/${id}`);
};

// export const updateTemplateLayoutService = async (
//   formData: object,
//   id: number
// ) => {
//   return axios.put(`${SOCIAL_TEMPLATE_LAYOUT_API_ENDPOINT}/${id}`, formData);
// };

export const addFrameLayoutService = async (formData: object) => {
  return axios.post(SOCIAL_FRAME_ALL_LAYOUT_API_ENDPOINT + "/Add", formData);
};

export const updateFrameLayoutService = async (
  formData: object,
  id: number
) => {
  return axios.put(`${SOCIAL_FRAME_ALL_LAYOUT_API_ENDPOINT}/${id}`, formData);
};

export const getFontService = async () => {
  return axios.get(`${SOCIAL_FONT_API_ENDPOINT}`);
};

export const getNFCFontService = async () => {
  return axios.get(`${NFC_FONT_API_ENDPOINT}`);
};


export const getFrameListService = (searchObj: searchparam) => {
  const queryString = getSearchQueryString(searchObj);

  return axios.get(`${SOCIAL_FRAME_LAYOUT_API_ENDPOINT}?${queryString}`);
};
export const getNFCFrameListService = (searchObj: searchparam) => {
  const queryString = getSearchQueryString(searchObj);

  return axios.get(`${SOCIAL_NFC_FRAME_LAYOUT_API_ENDPOINT}?${queryString}`);
};

export const postFrameImageService = (frameImage: any) => {
  return axios.post(SOCIAL_FRAME_LAYOUT_API_ENDPOINT, frameImage);
};
export const postNFCFrameImageService = (frameImage: any) => {
  return axios.post(SOCIAL_NFC_FRAME_LAYOUT_API_ENDPOINT, frameImage);
};

export const postFrameLayoutDataService = (frameData: any) => {
  return axios.post(SOCIAL_FRAME_LAYOUT_POST_ENDPOINT, frameData);
};
export const postNFCFrameLayoutDataService = (frameData: any) => {
  return axios.post(NFC_FRAME_LAYOUT_POST_ENDPOINT, frameData);
};
export const assignFrameService = (assignFrame: any) => {
  return axios.post(SOCIAL_ASSIGN_FRAME, assignFrame);
};

export const assignUserFrameService = (frameId: any) => {
  return axios.post(SOCIAL_ASSIGN_USER_FRAME, frameId);
}

export const downloadNFCFrameService = (assignFrame: any) => {
  return axios.post(NFC_DOWNLOAD_FRAME, assignFrame , {responseType : 'arraybuffer'});
};

export const DeleteNFCFrameService = (id: number) => {
  return axios.delete(`${SOCIAL_NFC_FRAME_LAYOUT_API_ENDPOINT}/${id}`);
}