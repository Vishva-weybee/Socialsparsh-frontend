import axios from "axios";
import {
  BUSNIESS_CAT,
  CMS_COUNTER,
  CMS_CUSTOM_PAGES,
  CMS_FOOTER_LINK_TEXT,
  CMS_GALLERY,
  CMS_GET_DETAILS,
  CMS_IMAGE_SLIDER,
  CMS_PRODUCT,
  CMS_PRODUCT_BY_CAT_ID,
  CMS_SAVE_DETAILS,
  CMS_SLIDER,
  CMS_TEAM,
  CMS_TESTIMONIALS,
  CMS_WEB_FONTS,
  UPDATE_USER_CATEGORY_SEQUENCE,
} from "../../../helpers/config";

// BASIC
export const getDetailsService = async () => {
  return axios.get(`${CMS_GET_DETAILS}`);
};

export const postDetailsService = async (userData: any) => {
  return axios.post(`${CMS_SAVE_DETAILS}`, userData);
};

// TESTIMONIALS
export const getTestimonialsService = async () => {
  return axios.get(`${CMS_TESTIMONIALS}`);
};

export const getTestimonialByIdService = async (id: any) => {
  return axios.get(`${CMS_TESTIMONIALS}/${id}`);
};

export const addTestimonialService = async (data: any) => {
  return axios.post(`${CMS_TESTIMONIALS}`, data);
};

export const testimonialSequenceService = async (data: any) => {
  return axios.put(`${CMS_TESTIMONIALS}`, data);
};

export const deleteTestimonialService = async (id: any) => {
  return axios.delete(`${CMS_TESTIMONIALS}/${id}`);
};

// Team
export const getTeamService = async () => {
  return axios.get(`${CMS_TEAM}`);
};

export const getTeamByIdService = async (id: any) => {
  return axios.get(`${CMS_TEAM}/${id}`);
};

export const addTeamService = async (data: any) => {
  return axios.post(`${CMS_TEAM}`, data);
};

export const teamSequenceService = async (data: any) => {
  return axios.put(`${CMS_TEAM}`, data);
};

export const deleteTeamService = async (id: any) => {
  return axios.delete(`${CMS_TEAM}/${id}`);
};

// Counter
export const getCounterService = async () => {
  return axios.get(`${CMS_COUNTER}`);
};

export const getCounterByIdService = async (id: any) => {
  return axios.get(`${CMS_COUNTER}/${id}`);
};

export const addCounterService = async (data: any) => {
  return axios.post(`${CMS_COUNTER}`, data);
};

export const counterSequenceService = async (data: any) => {
  return axios.put(`${CMS_COUNTER}`, data);
};

export const deleteCounterService = async (id: any) => {
  return axios.delete(`${CMS_COUNTER}/${id}`);
};

// Gallery
export const getGalleryItemsService = async () => {
  return axios.get(`${CMS_GALLERY}`);
};

export const getGalleryItemsByIdService = async (id: any) => {
  return axios.get(`${CMS_GALLERY}/${id}`);
};

export const addGalleryItemsService = async (data: any) => {
  return axios.post(`${CMS_GALLERY}`, data);
};

export const gallerySequenceService = async (data: any) => {
  return axios.put(`${CMS_GALLERY}`, data);
};

export const deleteGalleryItemsService = async (id: any) => {
  return axios.delete(`${CMS_GALLERY}/${id}`);
};

// Slider
export const getSliderService = async () => {
  return axios.get(`${CMS_SLIDER}`);
};

export const getSliderByIdService = async (id: any) => {
  return axios.get(`${CMS_SLIDER}/${id}`);
};

export const addSliderService = async (data: any) => {
  return axios.post(`${CMS_SLIDER}`, data);
};

export const sliderSequenceService = async (data: any) => {
  return axios.put(`${CMS_SLIDER}`, data);
};

export const deleteSliderService = async (id: any) => {
  return axios.delete(`${CMS_SLIDER}/${id}`);
};

// Custom Page
export const getCustomPagesService = async () => {
  return axios.get(`${CMS_CUSTOM_PAGES}`);
};

export const getCustomPageByIdService = async (id: any) => {
  return axios.get(`${CMS_CUSTOM_PAGES}/${id}`);
};

export const addCustomPageService = async (data: any) => {
  return axios.post(`${CMS_CUSTOM_PAGES}`, data);
};

export const deleteCustomPageService = async (id: any) => {
  return axios.delete(`${CMS_CUSTOM_PAGES}/${id}`);
};

// TextLink - Footer
export const getFooterTextLinkService = async () => {
  return axios.get(`${CMS_FOOTER_LINK_TEXT}`);
};

export const getFooterTextLinkByIdService = async (id: any) => {
  return axios.get(`${CMS_FOOTER_LINK_TEXT}/${id}`);
};

export const addFooterTextLinkService = async (data: any) => {
  return axios.post(`${CMS_FOOTER_LINK_TEXT}`, data);
};

export const footerTextLinkSequenceService = async (data: any) => {
  return axios.put(`${CMS_FOOTER_LINK_TEXT}`, data);
};

export const deleteFooterTextLinkService = async (id: any) => {
  return axios.delete(`${CMS_FOOTER_LINK_TEXT}/${id}`);
};

// Business Cat
export const getBusinessCatService = async (id?: any) => {
  return axios.get(id ? `${BUSNIESS_CAT}?userId=${id}` : `${BUSNIESS_CAT}`);
};

export const getBusinessCatByIdService = async (id: any) => {
  return axios.get(`${BUSNIESS_CAT}/id`);
};

export const deleteBusinessCatService = async (id: any) => {
  return axios.delete(`${BUSNIESS_CAT}/${id}`);
};

export const addBusinessCatService = async (data: any) => {
  const res = await axios.post(BUSNIESS_CAT, data);
  return res;
};

export const updateBusinessCatSequenceService = async (data: any) => {
  const res = await axios.put(UPDATE_USER_CATEGORY_SEQUENCE, data);
  return res;
};

export const businessCatSequenceService = async (data: any) => {
  return axios.put(`${BUSNIESS_CAT}`, data);
};

// Product / Service
export const getProductByCatIdService = async (id: any) => {
  return axios.get(`${CMS_PRODUCT_BY_CAT_ID}/${id}`);
};

export const getProductByIdService = async (id: any) => {
  return axios.get(`${CMS_PRODUCT}/${id}`);
};

export const deleteProductService = async (id: any) => {
  return axios.delete(`${CMS_PRODUCT}/${id}`);
};

export const addProductService = async (data: any) => {
  const res = await axios.post(CMS_PRODUCT, data);
  return res;
};

export const productSequenceService = async (data: any) => {
  return axios.put(`${CMS_PRODUCT}`, data);
};

// Image Slider
export const getImageSliderService = async () => {
  return axios.get(`${CMS_IMAGE_SLIDER}`);
};

export const getImageSliderByIdService = async (id: any) => {
  return axios.get(`${CMS_IMAGE_SLIDER}/${id}`);
};

export const addImageSliderService = async (data: any) => {
  return axios.post(`${CMS_IMAGE_SLIDER}`, data);
};

export const imageSliderSequenceService = async (data: any) => {
  return axios.put(`${CMS_IMAGE_SLIDER}`, data);
};

export const deleteImageSliderService = async (id: any) => {
  return axios.delete(`${CMS_IMAGE_SLIDER}/${id}`);
};

export const getFontsService = async () => {
  return axios.get(`${CMS_WEB_FONTS}`);
};
