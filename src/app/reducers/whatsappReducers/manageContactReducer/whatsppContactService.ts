import { WHATSAPP_CONTACT } from "@src/app/helpers/config";
import {
  getSearchQueryString,
  searchparam,
} from "@src/app/helpers/helperFunction";
import axios from "axios";

export const createWhatsAppContactService = (data: any) =>
  axios.post(`${WHATSAPP_CONTACT}/Create`, data);

export const updateWhatsAppContactService = (data: any) =>
  axios.put(`${WHATSAPP_CONTACT}/Update`, data);

export const getWhatsAppContactService = async (searchObj: searchparam) => {
  const queryString = getSearchQueryString(searchObj);
  const response: any = await axios.get(
    `${WHATSAPP_CONTACT}/Contacts?${queryString}`
  );
  return response;
};

export const getWhatsAppContactList = async () => {
  const response: any = await axios.get(`${WHATSAPP_CONTACT}/ContactList`);
  return response;
};

export const getWhatsAppContactById = async (contactId: string) => {
  const response = await axios.get(`${WHATSAPP_CONTACT}/Contact/${contactId}`);
  return response;
};

export const updateWhatsAppContactOptInStatus = async (
  contactId: number,
  optIn: boolean
) => {
  return await axios.put(`${WHATSAPP_CONTACT}/opt-in/${contactId}`, { optIn });
};

export const ExportWhatsAppContactService = async (searchObj: searchparam) => {
  const queryString = getSearchQueryString(searchObj);
  const response = await axios.get(
    `${WHATSAPP_CONTACT}/Export?${queryString}`,
    {
      responseType: "blob",
    }
  );
  return response;
};

export const ImportContactsService = async (data: any) =>
  axios.post(`${WHATSAPP_CONTACT}/ImportContacts`, data);

export const getContactMessagesService = async (
  searchObj: searchparam,
  contactId: number
) => {
  const queryString = getSearchQueryString(searchObj);
  const response: any = await axios.get(
    `${WHATSAPP_CONTACT}/Messages/${contactId}?${queryString}`
  );
  return response;
};

export const getAllMessagesService = async (searchObj: searchparam) => {
  const queryString = getSearchQueryString(searchObj);
  const response: any = await axios.get(
    `${WHATSAPP_CONTACT}/Messages?${queryString}`
  );
  return response;
};
