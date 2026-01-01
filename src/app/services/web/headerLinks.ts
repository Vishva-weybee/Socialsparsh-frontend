import { CMS_HEADER_LINKS, CMS_PAGES_AND_LINK } from "@src/app/helpers/config";
import axios, { AxiosResponse } from "axios";

export interface LinkListResponse {
  success: boolean;
  data: LinkRecord[];
  message: any;
  error: Error;
}

export interface LinkRecord {
  id: number;
  linkTitle: string;
  link: string;
  sequence: number;
}

export interface Error {
  errorCode: number;
  errorMessage: any;
}

export interface Data {
  header: MappedData;
  footer: MappedData;
}

export interface MenuSeqLink {
  success: boolean;
  data: Data;
  message: any;
  error: Error;
}

export interface MappedData {
  sequenced: Link[];
  unsequenced: Link[];
}

export interface Link {
  id: number;
  title: string;
  link: string;
  pageType: number;
  parentId: any;
  sequence: number;
  children: Link[];
}

export const fetchLinkList = () =>
  axios
    .get(`${CMS_HEADER_LINKS}`)
    .then((response: AxiosResponse<LinkListResponse>) => response.data);

export const fetchPagesAndLinks = () =>
  axios
    .get(CMS_PAGES_AND_LINK)
    .then((response: AxiosResponse<MenuSeqLink>) => response.data);
