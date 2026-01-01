import axios from "axios";
import { CMS_TEMPLATES } from "../../../helpers/config";

export const TemplateService = async () => {
  return axios.get(CMS_TEMPLATES);
};
