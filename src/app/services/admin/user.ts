import axios from "axios";
import {
  GET_MASTER_USER_SUB_CATEGORY,
  GET_USER_APP,
  GET_USER_SOCIALS,
  GET_USER_STATUS,
  GET_USER_SUB_CATEGORY,
  MAP_USER_SUB_CATEGORY,
  // SET_USER_APP,
  VERIFY_USER_STATUS,
} from "../../helpers/config";
import { IMPORT_USERS } from "../../helpers/config";

export interface UserData {
  label: string;
  value: string;
}

interface userRecords {
  No: number,
  mobile: string,
  companyName: string,
  logo: string,
  address1: string,
  address2: string,
  email: string,
  firstName: string,
  lastName: string,
  cityStatePincode: string
}


interface importUserRecord {
  ReferenceId: string,
  plan: number,
  defaultLogo: string,
  users: userRecords[]|null
}

//get use status
export const getUserStatus = (userId: string | undefined) => {
  return axios.get(GET_USER_STATUS, { params: { userId } });
};

//verify user
export const verifyUserStatus = (userId: string | undefined) => {
  return axios.put(VERIFY_USER_STATUS + "/" + userId + "?userId=" + userId);
};

//get user apps
export const getUserApps = (userId: string | undefined) => {
  return axios.get(GET_USER_APP + "?userId=" + userId);
};

//set user apps
// export const setUserApps = async (userId: string | undefined, apps: {app:string, assigned:string}[]) => {
//   return await axios.post(SET_USER_APP, { userId, apps });
// };

//set new user for registration
export const importUsers = (
  users: importUserRecord
) => {
  return axios({
    method: "post",
    url: IMPORT_USERS,
    data: { ...users },
  })
};

//set user mapped category
export const mapUserCategory = (
  userId: string | undefined,
  subCategory: string[]
) => {
  return axios.post(MAP_USER_SUB_CATEGORY, { userId, subCategory });
};

//get user mapped category
export const getUserMapCategory = (userId: string | undefined) => {
  return axios.get(GET_USER_SUB_CATEGORY + userId);
};

//get user social account
export const getUserSocialAccounts = (userId: string | undefined) => {
  return axios.get(GET_USER_SOCIALS + userId);
};

//get user social account
export const getUserSubcategory = () => {
  return axios.get(GET_MASTER_USER_SUB_CATEGORY);
};
