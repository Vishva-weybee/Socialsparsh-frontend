import { WHATSAPP_BUSINESS_ACCOUNT } from '@src/app/helpers/config';
import axios from 'axios';

export const connectWhatsAppAccountService = (data: any) =>
  axios.post(`${WHATSAPP_BUSINESS_ACCOUNT}/connect`, data);

export const getWhatsAppAccountService = () =>
  axios.get(`${WHATSAPP_BUSINESS_ACCOUNT}/account`);

export const disconnectWhatsAppAccountService = () =>
  axios.post(`${WHATSAPP_BUSINESS_ACCOUNT}/disconnect`); 