import { DELETE_USER, VERFIY_PASSOWRD } from "@src/app/helpers/config";
import axios from "axios";

export const verfiyPassword = async (data: any) => {
  return await axios.post(`${VERFIY_PASSOWRD}`, data);
};
export const deleteUser = async () => {
  return await axios.delete(`${DELETE_USER}`);
};
