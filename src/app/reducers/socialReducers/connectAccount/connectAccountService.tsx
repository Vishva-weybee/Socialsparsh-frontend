import axios from "axios";
import {
  DELETE_SOCIAL_ACCOUNT,
  GET_USER_SOCIALS,
  SOCIAL_CONNECTED_ACCOUNT_LIST,
  SOCIAL_POST_TO_SOCIAL_CHANNEL,
  SOCIAL_SCHEDULE_TO_SOCIAL_CHANNEL,
} from "../../../helpers/config";

export const getConnetAccountService = async (userId?: string) => {
  return axios.get(
    userId ? GET_USER_SOCIALS + userId : SOCIAL_CONNECTED_ACCOUNT_LIST
  );
};

export const addPostTosocialAccountService = async (formData: any) => {
  return axios.post(`${SOCIAL_POST_TO_SOCIAL_CHANNEL}`, formData);
};

export const addScheduleTosocialAccountService = async (formData: any) => {
  return axios.post(`${SOCIAL_SCHEDULE_TO_SOCIAL_CHANNEL}`, formData);
};

export const deleteConnectedAccountService = async (
  accountId: string | number,
  plateformId: string | number
) => {
  return axios.delete(`${DELETE_SOCIAL_ACCOUNT}/${accountId}/${plateformId}`);
};
