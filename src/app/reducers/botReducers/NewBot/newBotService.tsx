import axios from "axios";
import { BOT_COPY_TO_NEW, BOT_CREATE_NEW_BOT } from "../../../helpers/config";

export const CreateNewBot = async (id: any, data: any) => {
  const res = await axios.post(`${BOT_CREATE_NEW_BOT}`, data);
  return res;
};

export const CopyBot = async (id: number, data: any) => {
  const res = await axios.post(`${BOT_COPY_TO_NEW}/${id}`, data);
  return res;
};
