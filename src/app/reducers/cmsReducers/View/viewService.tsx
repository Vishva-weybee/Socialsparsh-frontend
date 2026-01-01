import axios from "axios";
import { CMS_VIEW_TEMPLATE } from "../../../helpers/config";

export const viewTemplateService = async (viewId: any) => {
  return axios.get(`${CMS_VIEW_TEMPLATE}${viewId}/DefaultPreview`);
};
