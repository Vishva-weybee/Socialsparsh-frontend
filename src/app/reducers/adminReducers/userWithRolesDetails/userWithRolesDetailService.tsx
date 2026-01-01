import axios, { AxiosResponse } from "axios";
import {
  ADD_ROLE,
  ADMIN_API_URL,
  USER_API_ENDPOINT,
} from "../../../helpers/config";
import {
  getSearchQueryString,
  searchparam,
} from "../../../helpers/helperFunction";

export interface UserListInterface {
  success: boolean;
  data: Data;
  message: any;
  error: Error;
}

export interface Data {
  page_Number: number;
  page_Size: number;
  total_Record_Count: number;
  records: Record[];
  properties: any;
}

export interface Record {
  id: string;
  registrationDate: string;
  userName: string;
  phoneNumber: string;
  companyName: string;
  email?: string;
  statusId: number;
  isActive: boolean;
  referralCode: string;
  userSubCategories: any[];
}

export interface Error {
  errorCode: number;
  errorMessage: any;
}

export const getUserWithRoleDetailService = async (searchObj: searchparam) => {
  const queryString = getSearchQueryString(searchObj);
  const response: AxiosResponse<UserListInterface> = await axios.get(
    `${USER_API_ENDPOINT}?${queryString}`
  );
  return response;
};

// export const addRoleService = async (formData: any) => {
//   return axios({
//     method: "post",
//     url: ADD_ROLE,
//     data: formData,
//     headers: { "Content-Type": "multipart/form-data" },
//   });
// };
export const addRoleService = async (formData: any) => {
  return axios({
    method: "post",
    // url: "http://localhost:6052/Administrator/Addrole",
    url: ADD_ROLE,
    data: formData,
    headers: { "Content-Type": "application/json" },
  });
};
export const getRoleByIdService = async (id: any) => {
  return axios({
    method: "get",
    // url:`http://localhost:6052/Administrator/Roles/${id}/Permissions`,
    url: `${ADMIN_API_URL}/Roles/${id}/Permissions`,
  });
};

export const updateRoleService = async (formData: any) => {
  return axios({
    method: "put",
    // url: "http://localhost:6052/Administrator/Updaterole",
    url: `${ADMIN_API_URL}/Updaterole`,
    data: formData,
    headers: { "Content-Type": "application/json" },
  });
};

export const deleteUserService = async (id: number, isActive: boolean) => {
  const data = {
    id: id,
    isActive: isActive,
  };
  return axios.put(`${USER_API_ENDPOINT}/${id}/UpdateStatus`, data);
};
