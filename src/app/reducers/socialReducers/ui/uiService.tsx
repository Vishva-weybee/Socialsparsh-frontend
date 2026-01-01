import axios from "axios";
import {
  SOCIAL_CATEGORY_WISE_TEMPLATE_LIST_API_ENDPOINT,
  SOCIAL_MULTIPLE_CATEGORY_WISE_TEMPLATE_LIST_API_ENDPOINT,
  SOCIAL_CATEGORY_WISE_SUBCATEGORY_API_ENDPOINT,
  SOCIAL_TEMPALTE_DETAILS,
  SOCIAL_ALL_CATEGORY_API_ENDPOINT,
  SOCIAL_MULTIPLE_SUB_CATEGORY_WISE_TEMPLATE_LIST_API_ENDPOINT,
  SOCIAL_GLOBAL_ACTIVE_CATEGORY_API_ENDPOINT,
} from "../../../helpers/config";

export const GetUiImages = async () => {
  const res = await axios.get(
    `${SOCIAL_CATEGORY_WISE_TEMPLATE_LIST_API_ENDPOINT}`
  );
  return res;
};

export const GetActiveCategories = async () => {
  const res = await axios.get(`${SOCIAL_GLOBAL_ACTIVE_CATEGORY_API_ENDPOINT}`);
  return res;
};

export const GetRelatedCategories = async (category: any) => {
  const res = await axios.get(
    `${SOCIAL_MULTIPLE_CATEGORY_WISE_TEMPLATE_LIST_API_ENDPOINT}${category}`
  );
  return res;
};
export const GetRelatedSubCategories = async (id: any) => {
  const res = await axios.get(
    `${SOCIAL_MULTIPLE_SUB_CATEGORY_WISE_TEMPLATE_LIST_API_ENDPOINT}/${id}`
  );
  return res;
};

export const getSubCategoryList = async (id: any) => {
  const res = await axios.get(
    `${SOCIAL_CATEGORY_WISE_SUBCATEGORY_API_ENDPOINT}${id}`
  );
  return res;
};
