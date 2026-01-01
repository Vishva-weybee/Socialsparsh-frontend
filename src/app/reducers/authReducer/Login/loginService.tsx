import axios from "axios";
import { LOGIN_DETAILS } from "../../../helpers/config";

export const loginService = async () => {
  try {
    const res = await axios.get(`${LOGIN_DETAILS}`);
    return res.data;
  } catch (err: any) {
    return err.message;
  }
};
