import axios from "axios";
import {
  SOCIAL_TEMPLATE_FIELD_API_ENDPOINT,
  SOCIAL_TEMPLATE_FIELD_TYPE_API_ENDPOINT,
} from "../../../helpers/config";
import { getSearchQueryString } from "../../../helpers/helperFunction";
import { searchparam } from "../../../helpers/helperFunction";

export const addTemplateFieldService = async (formData: object) => {
  return axios.post(SOCIAL_TEMPLATE_FIELD_API_ENDPOINT, formData);
};

export const getTemplateFieldTypeService = async () => {
  return axios.get(SOCIAL_TEMPLATE_FIELD_TYPE_API_ENDPOINT);
};

export const viewTemplateFieldService = async (searchObj: searchparam) => {
  const queryString = getSearchQueryString(searchObj);
  return axios.get(`${SOCIAL_TEMPLATE_FIELD_API_ENDPOINT}?${queryString}`);
};

export const getTemplateFieldService = async (id: number) => {
  return axios.get(`${SOCIAL_TEMPLATE_FIELD_API_ENDPOINT}/${id}`);
};

export const updateTemplateFieldService = async (formData: any, id: number) => {
  return axios.put(`${SOCIAL_TEMPLATE_FIELD_API_ENDPOINT}/${id}`, formData);
};

export const updateTemplateFieldStatusService = async (
  formData: object,
  id: number
) => {
  return axios.put(
    `${SOCIAL_TEMPLATE_FIELD_API_ENDPOINT}/${id}/UpdateStatus`,
    formData
  );
};
