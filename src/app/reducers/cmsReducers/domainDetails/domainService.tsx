import axios from "axios";
import {
  CMS_PUBLISH_SITE,
  CMS_VALIDATE_CNAME,
  CMS_YOUR_DOMAIN,
} from "../../../helpers/config";

export const addYourDomainService = async (details: any) => {
  return axios.post(`${CMS_YOUR_DOMAIN}`, details);
};

export const getYourDomainService = async () => {
  return axios.get(`${CMS_YOUR_DOMAIN}`);
};

export const publishYourDomainService = async (
  templateId: any,
  isYourDomain?: boolean
) => {
  return axios.get(
    `${CMS_PUBLISH_SITE}/${!isYourDomain}?templateId=${templateId}`
  );
};

export const validateCname = async () => {
  return axios.post(`${CMS_VALIDATE_CNAME}`);
};
