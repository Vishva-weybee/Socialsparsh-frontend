import axios from "axios";
import { CARD_API_ENDPOINT, CARD_PDF_API_ENDPOINT, CARD_VISITOR_URL, COPY_CARD_API_ENDPOINT } from "../../../helpers/config";
import {
  getSearchQueryString,
  searchparam,
} from "../../../helpers/helperFunction";
import { ITEMS_PER_PAGE_CARD } from "@src/app/helpers/GlobalConstants";
import moment from "moment";

export const addCardDataService = async (formData: any) => {
  return axios({
    method: "post",
    url: CARD_API_ENDPOINT,
    data: formData,
    headers: { "Content-Type": "multipart/form-data" },
  });
};

export const viewCardDataService = async (searchObj: searchparam) => {
  const queryString = getSearchQueryString(searchObj);
  return axios.get(
    `${CARD_API_ENDPOINT}?${queryString}PageSize=${ITEMS_PER_PAGE_CARD}`
  );
};

export const getCardDataService = async (id: number) => {
  return axios.get(`${CARD_API_ENDPOINT}/${id}`);
};

export const getCopyCardDataService = async (id: number) => {
  return axios.get(`${COPY_CARD_API_ENDPOINT}/${id}`);
};
export const getCardPdfDataService = async (id: number) => {
  return axios.get(`${CARD_PDF_API_ENDPOINT}/${id}`);
};

export const deleteCardDataService = async (id: number) => {
  return axios.delete(`${CARD_API_ENDPOINT}/${id}`);
};

export const updateCardDataService = async (formData: any, id: number) => {
  return axios.put(`${CARD_API_ENDPOINT}/${id}`, formData);
};

export const getCardLinkService = async (id: any, name: any) => {
  const queryString = `id=${encodeURIComponent(id)}&name=${encodeURIComponent(
    name
  )}`;
  return axios.get(`${CARD_API_ENDPOINT}/GetLink?${queryString}`);
};

export const getCardWithLinkService = async (id: any, stringid: any) => {
  return axios.get(`${CARD_API_ENDPOINT}/Details/${id}/${stringid}`);
};

export const getCardVisitorsService = async (
  cardId: string | Number,
  searchObj: searchparam
) => {
  let newObj = searchObj;
  if (searchObj.EndDate) {
    newObj = {
      ...searchObj,
      StartDate: moment(searchObj.StartDate, "DD-MM-YYYY").format("YYYY-MM-DD"),
      EndDate: moment(searchObj.EndDate, "DD-MM-YYYY").format("YYYY-MM-DD"),
    };
  }
  const queryString = getSearchQueryString(newObj);
  const res = await axios.get(
    `${CARD_VISITOR_URL}/${cardId}/false?${queryString}`
  );
  return res.data;
};

export const exportCardVisitors = async (cardId: any, searchObj: any) => {
  let newObj = searchObj;
  if (searchObj.EndDate) {
    newObj = {
      ...searchObj,
      StartDate: moment(searchObj.StartDate, "DD-MM-YYYY HH:mm:ss").format(
        "YYYY-MM-DD HH:mm:ss"
      ),
      EndDate: moment(searchObj.EndDate, "DD-MM-YYYY HH:mm:ss").format(
        "YYYY-MM-DD HH:mm:ss"
      ),
    };
  }
  const queryString = getSearchQueryString(newObj);
  const res = await axios.get(
    `${CARD_VISITOR_URL}/${cardId}/true?${queryString}`,
    {
      responseType: "blob",
    }
  );
  return res;
};
