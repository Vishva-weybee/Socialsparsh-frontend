import { COUNTRY_CODES } from "@src/app/helpers/config";
import axios from "axios";

export const getCountryCodeService = async () => {
  const res = await axios.get(`${COUNTRY_CODES}`);
  return res.data;
};
