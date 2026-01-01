import { WHATSAPP_MESSAGE_CAMPAIGN } from "@src/app/helpers/config";
import { getSearchQueryString, searchparam } from "@src/app/helpers/helperFunction";
import axios from "axios";

export const createWhatsAppCampaignService = (data: any) =>
  axios.post(`${WHATSAPP_MESSAGE_CAMPAIGN}/Create`, data);

export const getWhatsAppCampaignService = async (searchObj: searchparam) => {
  const queryString = getSearchQueryString(searchObj);
  const response: any = await axios.get(
    `${WHATSAPP_MESSAGE_CAMPAIGN}/Campaigns?${queryString}`
  );
  return response;
};


export const getWhatsAppCampaignDetailsService = async (searchObj: searchparam , campaignId :number) => {
  const queryString = getSearchQueryString(searchObj);
  const response: any = await axios.get(
    `${WHATSAPP_MESSAGE_CAMPAIGN}/Campaign/${campaignId}?${queryString}`
  );
  return response;
};

export const pauseWhatsAppCampaignService = (campaignId: number) =>
  axios.post(`${WHATSAPP_MESSAGE_CAMPAIGN}/Pause/${campaignId}`);

export const resumeWhatsAppCampaignService = (campaignId: number) =>
  axios.post(`${WHATSAPP_MESSAGE_CAMPAIGN}/Resume/${campaignId}`);

export const resendFailedWhatsAppCampaignService = (campaignId: number) =>
  axios.post(`${WHATSAPP_MESSAGE_CAMPAIGN}/ResendFailed/${campaignId}`);