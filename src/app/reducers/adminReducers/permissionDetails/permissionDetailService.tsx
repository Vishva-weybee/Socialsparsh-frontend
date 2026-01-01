import axios from "axios";
import { GET_ALL_PERMISSIONS } from "../../../helpers/config";

export const getPermissionsService = async () => {
    return axios.get(`${GET_ALL_PERMISSIONS}`);
  };