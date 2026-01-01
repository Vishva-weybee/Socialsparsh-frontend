import { WHATSAPP_MESSAGE_TEMPLATE } from '@src/app/helpers/config';
import { getSearchQueryString, searchparam } from '@src/app/helpers/helperFunction';
import axios from 'axios';


export const RegisterMessageTemplate = (data: any) =>
  axios.post(`${WHATSAPP_MESSAGE_TEMPLATE}/register`, data);

export const getWhatsAppTemplates = async (searchObj: searchparam) => {
  const queryString = getSearchQueryString(searchObj);
  const response: any = await axios.get(
    `${WHATSAPP_MESSAGE_TEMPLATE}/templates?${queryString}`
  );
  return response;
};

export const syncWhatsAppTemplates = () => 
     axios.get(`${WHATSAPP_MESSAGE_TEMPLATE}/sync_templates`);

export const getWhatsAppTemplateDetailsList = () =>
  axios.get(`${WHATSAPP_MESSAGE_TEMPLATE}/templateDetailsList`);

export const getWhatsAppTemplateList = () =>
  axios.get(`${WHATSAPP_MESSAGE_TEMPLATE}/templateList`);
