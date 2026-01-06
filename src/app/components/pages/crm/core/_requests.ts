import axios from "axios";

// const API_URL = import.meta.env.VITE_REACT_APP_BASE_URL;
const API_URL = (import.meta.env.VITE_REACT_APP_BASE_URL || "").replace(
  /\/$/,
  ""
);

export const GET_INQUIRY_LIST = `${API_URL}/CRM/Inquiry/List`;
export const CREATE_INQUIRY = `${API_URL}/CRM/Inquiry/Create`;
export const GET_USER_CATEGORIES = `${API_URL}/WEB/UserCategory`;
export const FETCH_FOLLOWUP_LIST = `${API_URL}/CRM/Followup/List`;
export const CREATE_FOLLOWUP = `${API_URL}/CRM/Followup/Create`;
export const TAKE_FOLLOWUP = `${API_URL}/CRM/Followup/Take`;
export const UPDATE_FOLLOWUP = `${API_URL}/CRM/Followup/Update`;
export const FETCH_BILL_LIST = `${API_URL}/CRM/Bill/List`;
export const CREATE_BILL = `${API_URL}/CRM/Bill/Create`;
export const CONVERT_ESTIMATE = `${API_URL}/CRM/Bill/Convert`;
export const UPDATE_BILL_STATUS = `${API_URL}/CRM/Bill/UpdateStatus`;

export interface Product {
  id: number;
  productName: string;
  description?: string;
}

export interface Category {
  id: number;
  categoryName: string;
  products: Product[];
}

export interface UserCategoriesResponse {
  success: boolean;
  message: string;
  data: Category[];
}

export const fetchInquiryList = async (params: any) => {
  const res = await axios.get(GET_INQUIRY_LIST, { params });
  return res.data;
};

export const fetchUserCategories = async (
  userId?: string
): Promise<UserCategoriesResponse> => {
  const url = userId
    ? `${GET_USER_CATEGORIES}?userId=${userId}`
    : GET_USER_CATEGORIES;
  const res = await axios.get(url);
  return res.data;
};

export const UPDATE_INQUIRY = `${API_URL}/CRM/Inquiry/Update`;

export const getInquiryById = async (id: number) => {
  const res = await axios.get(`${API_URL}/CRM/Inquiry/${id}`);
  return res.data;
};

// This fetches the list for your searchable dropdown
export const fetchAllContacts = async () => {
  const res = await axios.get(`${API_URL}/Contact/ContactList`);
  return res.data;
};

// src/app/modules/crm/core/_requests.ts

export const extractAIData = async (description: string) => {
  // We send an object { description: "..." } to match our new C# model
  const res = await axios.post(`${API_URL}/CRM/Inquiry/AI-Extract`, {
    description,
  });
  return res.data;
};

export const fetchFollowupList = async (params: any) => {
  const res = await axios.get(FETCH_FOLLOWUP_LIST, { params });
  return res.data;
};

export const createFollowup = async (payload: any) => {
  const res = await axios.post(CREATE_FOLLOWUP, payload);
  return res.data;
};

export const takeFollowupApi = async (payload: any) => {
  const res = await axios.post(TAKE_FOLLOWUP, payload);
  return res.data;
};

// Ensure you also have this to fetch single followup data for pre-filling
export const getFollowupById = async (id: number) => {
  const res = await axios.get(`${API_URL}/CRM/Followup/${id}`); // Assuming you have a GET by ID
  return res.data;
};

export const fetchBillList = async (params: any) => {
  const res = await axios.get(FETCH_BILL_LIST, { params });
  return res.data;
};

export const createBillApi = async (payload: any) => {
  const res = await axios.post(CREATE_BILL, payload);
  return res.data;
};

export const convertToInvoiceApi = async (id: number) => {
  const res = await axios.put(`${CONVERT_ESTIMATE}/${id}`);
  return res.data;
};

export const fetchCRMInsights = async () => {
  const res = await axios.get(`${API_URL}/CRM/Dashboard/Insights`);
  return res.data;
};
