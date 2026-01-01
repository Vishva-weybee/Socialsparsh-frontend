import axios from "axios";
import { CMS_ADD_TEMPLATE, CMS_TEMPLATES, CMS_UPDATE_TEMPLATE } from "../../../helpers/config";

export const addTemplateService = async (details: any) => {
    return axios.post(`${CMS_ADD_TEMPLATE}`, details);
}

export const deleteTemplateService = async (id: any) => {
    return axios.delete(`${CMS_TEMPLATES}/${id}`,);
}

export const getTemplateByIdService = async (id: any) => {
    return axios.get(`${CMS_TEMPLATES}/${id}`,);
}

export const updateTemplateByIdService = async (id: any, details: any) => {
    return axios.put(`${CMS_UPDATE_TEMPLATE}/${id}`, details);
}
