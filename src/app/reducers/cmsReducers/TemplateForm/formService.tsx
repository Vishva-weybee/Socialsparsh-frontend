import axios from "axios";
import { CMS_TEMPLATE_FIELDS, CMS_DOWNLOAD_TEMPLATE, CMS_TEMPLATES, CMS_PREVIEW } from "../../../helpers/config";

export const templateFieldsService = async (templateId: any) => {
  return axios.get(`${CMS_TEMPLATE_FIELDS}${templateId}/Fields`);
};
export const downloadTemplateService = async (previewId: any) => {
  return axios({
    url: `${CMS_DOWNLOAD_TEMPLATE}${previewId}/Download`,
    method: "GET",
    responseType: "blob",
  }).then((response) => {
    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `Template.zip`);
    document.body.appendChild(link);
    link.click();
  });
};

export const previewTemplateService = async (previewId: any) => {
  return axios.get(`${CMS_PREVIEW}?templateId=${previewId}`);
};

export const saveTemplateService = async (userData: any, templateId: any) => {
  return axios.post(`${CMS_TEMPLATES}${templateId}`, userData, {
    // headers: {
    //   IdUser: 1,
    //   TemplatePageId: `${templateId}`,
    // },
  });
};
