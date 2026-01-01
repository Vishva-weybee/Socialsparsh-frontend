import axios from "axios";
import { BOT_DELETE_IMAGE_FILE, BOT_GET_ALL_CHAT_COMPONENT, BOT_GET_BOT_DETAIL, BOT_GET_FLOW, BOT_POST_CHAT_FLOW, BOT_UPLOAD_IMAGE_FILE, DELETE_REGISTER_BOT_TO_WHATSAPP, GET_BOT_DETAILS_FOR_CREATE_BOT, GET_REGISTER_BOT_TO_WHATSAPP, REGISTER_BOT_TO_WHATSAPP } from "../../../helpers/config";

export const GetChatComponents = async () => {
  const res = await axios.get(`${BOT_GET_ALL_CHAT_COMPONENT}`);
  return res;
};

export const GetChatFlow = async (id: any) => {
  const res = await axios.get(`${BOT_GET_FLOW}/${id}`);
  return res;
};

export const PostChaFlow = async (data: any) => {
  const res = await axios.put(`${BOT_POST_CHAT_FLOW}`, data);
  return res;
};

export const GetBotDetail = async (id: any) => {
  const res = await axios.get(`${BOT_GET_BOT_DETAIL}/${id}`);
  return res;
};

export const GetBotDetailForCreateBot = async (id: any) => {
  const res = await axios.get(`${GET_BOT_DETAILS_FOR_CREATE_BOT}?botId=${id}`);
  return res;
};

export const uploadImageFileService = async (data: any) => {
  const res = await axios.post(`${BOT_UPLOAD_IMAGE_FILE}`, data);
  return res;
};

export const deleteImageFileService = async (frontendId: any) => {
  const res = await axios.delete(`${BOT_DELETE_IMAGE_FILE}?FrontendId=${frontendId}`);
  return res;
};

export const registerBotToWhatsApp = async (data: any) => {
  const res = await axios.post(`${REGISTER_BOT_TO_WHATSAPP}`,data);
  return res;
};

export const getRegisteredBotWhatsAppDetails = async (botId: any) => {
  const res = await axios.get(`${GET_REGISTER_BOT_TO_WHATSAPP}?chatbotId=${botId}`);
  return res;
};

export const deleteRegisteredBotWhatsAppDetails = async (botId: any) => {
  const res = await axios.delete(`${DELETE_REGISTER_BOT_TO_WHATSAPP}?chatbotId=${botId}`);
  return res;
};