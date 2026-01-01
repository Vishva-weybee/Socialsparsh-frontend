import axios from "axios";
import { SOCIAL_CATEGORY_API_ENDPOINT, SOCIAL_SUB_CATEGORY_API_ENDPOINT } from "../../../helpers/config";
import { getSearchQueryString } from "../../../helpers/helperFunction";
import { searchparam } from "../../../helpers/helperFunction";

export const addCategoryService = async (formData: object) => {
  // return axios.post(SOCIAL_CATEGORY_API_ENDPOINT, {...formData})
  // return axios.post(SOCIAL_CATEGORY_API_ENDPOINT, formData

  return axios({
    method: "post",
    url: SOCIAL_CATEGORY_API_ENDPOINT,
    data: formData,
    //   headers: {  "Content-Type": "multipart/form-data" },
  });
};

export const addSubCategoryService = async (formData: object) => {
  // return axios.post(SOCIAL_SUB_CATEGORY_API_ENDPOINT, formData)
  return axios({
    method: "post",
    url: SOCIAL_SUB_CATEGORY_API_ENDPOINT,
    data: formData,
    headers: { "Content-Type": "multipart/form-data" },
  });
};

export const viewCategoryService = async (searchObj: searchparam) => {
  const queryString = getSearchQueryString(searchObj);
  return axios.get(`${SOCIAL_CATEGORY_API_ENDPOINT}?${queryString}`);
};

export const viewSubCategoryService = async (searchObj: searchparam) => {
  const queryString = getSearchQueryString(searchObj);
  return axios.get(`${SOCIAL_SUB_CATEGORY_API_ENDPOINT}?${queryString}`);
};

export const getCategoryService = async (id: number) => {
  return axios.get(`${SOCIAL_CATEGORY_API_ENDPOINT}/${id}`);
};

export const getSubCategoryService = async (id: number) => {
  return axios.get(`${SOCIAL_SUB_CATEGORY_API_ENDPOINT}/${id}`);
};

export const updateCategoryService = async (formData: object, id: number) => {
  // return axios.put(`${SOCIAL_CATEGORY_API_ENDPOINT}/${id}`, {...formData})
  return axios({
    method: "put",
    url: `${SOCIAL_CATEGORY_API_ENDPOINT}/${id}`,
    data: formData,
    headers: { "Content-Type": "multipart/form-data" },
  });
};

export const updateSubCategoryService = async (formData: object, id: number) => {
  // return axios.put(`${SOCIAL_SUB_CATEGORY_API_ENDPOINT}/${id}`, {...formData})
  return axios({
    method: "put",
    url: `${SOCIAL_SUB_CATEGORY_API_ENDPOINT}/${id}`,
    data: formData,
    headers: { "Content-Type": "multipart/form-data" },
  });
};

export const updateCategoryStatusService = async (formData: object, id: number) => {
  return axios.put(`${SOCIAL_CATEGORY_API_ENDPOINT}/${id}/UpdateStatus`, formData);
};

export const updateSubCategoryStatusService = async (formData: object, id: number) => {
  return axios.put(`${SOCIAL_SUB_CATEGORY_API_ENDPOINT}/${id}/UpdateStatus`, formData);
};
