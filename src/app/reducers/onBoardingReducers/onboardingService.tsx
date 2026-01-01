import axios from "axios";
import { BUSNIESS_CAT, ADD_LOCATION, GET_LOCATION, USER_LOCATION, BRAND_INFO, BRAND_BILLING_INFO } from "../../helpers/config";

export const addBusinessCatService = async (data: any, id?: any) => {
  const res = await axios.post(id ? `${BUSNIESS_CAT}?userId=${id}` : BUSNIESS_CAT, data);
  return res;
};

export const getLocationService = async () => {
  const res = await axios.get(GET_LOCATION);
  return res;
};

export const postLocationService = async (data: any, id: any) => {
  const res = await axios.post(id ? `${ADD_LOCATION}/?userId=${id}` : ADD_LOCATION, data);
  return res;
};

export const postUserLocationService = async (id?: any) => {
  const res = await axios.get(id ? `${USER_LOCATION}?userId=${id}` : USER_LOCATION);
  return res;
};

export const addBrandInfoService = async (data: any, id?: any) => {
  const res = await axios.post(id ? `${BRAND_INFO}?userId=${id}` : BRAND_INFO, data);
  return res;
};

export const addBrandBillingService = async (data: any, id?: any) => {
  const res = await axios.post(id ? `${BRAND_BILLING_INFO}?userId=${id}` : BRAND_BILLING_INFO, data);
  return res;
};

export const getBrandInfoService = async (id?: any) => {
  const res = await axios.get(id ? `${BRAND_INFO}?userId=${id}` : BRAND_INFO);
  return res;
};
