import { ALL_PAYMENT_METHOD } from "@src/app/helpers/config";
import axios from "axios";

export const GetAllPaymentMethods = async () => {
  const res = await axios.get(`${ALL_PAYMENT_METHOD}`);
  return res.data;
};
