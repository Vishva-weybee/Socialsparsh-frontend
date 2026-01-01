import { WHATSAPP_GROUP } from "@src/app/helpers/config";
import { getSearchQueryString, searchparam } from "@src/app/helpers/helperFunction";
import axios from "axios";


export const createWhatsAppGroupService = (data: any) =>
  axios.post(`${WHATSAPP_GROUP}/Create`, data);

export const updateWhatsAppGroupService = (data: any) =>
  axios.put(`${WHATSAPP_GROUP}/Update`, data);

export const getWhatsAppGroupService = async (searchObj: searchparam) => {
  const queryString = getSearchQueryString(searchObj);
  const response: any = await axios.get(
    `${WHATSAPP_GROUP}/Groups?${queryString}`
  );
  return response;
};

export const getWhatsAppGroupList = async ()=>{
    const response: any = await axios.get(
        `${WHATSAPP_GROUP}/GroupList`
    );
    return response;
}

export const getWhatsAppGroupById = async (groupId: string) => {
  const response = await axios.get(`${WHATSAPP_GROUP}/Group/${groupId}`);
  return response;
};