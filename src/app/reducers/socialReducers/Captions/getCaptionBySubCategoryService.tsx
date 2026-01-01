import axios from "axios";
import { SOCIAL_TEMPLATE_CAPTION_ENDPOINT } from "../../../helpers/config";

export const getCaptionBySubcategoryService = async (id: number) => {
  return axios.get(`${SOCIAL_TEMPLATE_CAPTION_ENDPOINT}/SubCategoryId/${id}`);
};
export const getCaptionByTemplateService = async (id: number) => {
  return axios.get(`${SOCIAL_TEMPLATE_CAPTION_ENDPOINT}/TemplateId/${id}`);
};
