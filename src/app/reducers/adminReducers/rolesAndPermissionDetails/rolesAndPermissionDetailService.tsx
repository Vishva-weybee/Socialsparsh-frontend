import axios from "axios";
import { ADMIN_API_URL } from "../../../helpers/config";

export const getRolesAndPermissionDetailService = async () => {
  return axios.get(`${ADMIN_API_URL}/Roles`);
};
