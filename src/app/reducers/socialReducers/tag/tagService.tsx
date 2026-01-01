import axios from "axios";
import { SOCIAL_TAG_API_ENDPOINT } from "../../../helpers/config";
import { getSearchQueryString } from "../../../helpers/helperFunction";
import { searchparam } from "../../../helpers/helperFunction";

export const addTagService = async (formData: any) => {
  return axios({
    method: "post",
    url: SOCIAL_TAG_API_ENDPOINT,
    data: formData,
    headers: { "Content-Type": "multipart/form-data" },
  });
};

export const viewTagService = async (searchObj: searchparam) => {
  const queryString = getSearchQueryString(searchObj);
  return axios.get(`${SOCIAL_TAG_API_ENDPOINT}?${queryString}`);
};

export const getTagService = async (id: number) => {
  return axios.get(`${SOCIAL_TAG_API_ENDPOINT}/${id}`);
};

export const updateTagService = async (formData: any, id: number) => {
  return axios.put(`${SOCIAL_TAG_API_ENDPOINT}/${id}`, formData);
};
export const updateTagStatusService = async (formData: object, id: number) => {
  return axios.put(`${SOCIAL_TAG_API_ENDPOINT}/${id}/UpdateStatus`, formData);
};

// export const GetChatComponents = () => {
//     return axios
//         .get("https://localhost:44329/api/BOTComponent/GetAllComponentTypes")
//         .then((res: any) => res.data.records)
//         .catch((err: any) => err.message)
// }
