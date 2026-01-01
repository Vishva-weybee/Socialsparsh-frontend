import { TemplateReducerCMS } from "./templates/templatesReducer";
import { viewTemplateReducer } from "./View/viewReducer";
import { TemplateFieldsReducer } from "./TemplateForm/templateFieldsReducer";
import { downloadTemplateReducer } from "./TemplateForm/downloadTemplateReducer";
import { previewTemplateReducer } from "./TemplateForm/previewTemplateReducer";
import { saveTemplateReducer } from "./TemplateForm/SaveTemplateReducer";
import { saveImageReducer } from "./Image/imageReducer";

import { getDetailsReducer } from "./websiteForm/getDetailsReducer";
import { getTestimonialsReducer } from "./websiteForm/getTestimonialsReducer";
import { getGalleryItemsReducer } from "./websiteForm/getGalleryItemsReducer";
import { getCustomPageReducer } from "./websiteForm/getCustomPageReducer";
import { getSliderReducer } from "./websiteForm/getSliderReducer";
import { getCounterReducer } from "./websiteForm/getCounterReducer";
import { getTextLinkReducer } from "./websiteForm/getTextLinkReducer";
import { getTeamReducer } from "./websiteForm/getTeamReducer";
import { getCounterByIdReducer } from "./websiteForm/getCounterById";
import { getTeamByIdReducer } from "./websiteForm/getTeamByIdReducer";
import { getTextLinkByIdReducer } from "./websiteForm/getTextLinkByIdReducer";
import { getSliderByIdReducer } from "./websiteForm/getSliderById";
import { getGalleryByIdReducer } from "./websiteForm/getGalleryByIdReducer";
import { getCustomPageByIdReducer } from "./websiteForm/getCustomPageByIdReducer";
import { getTestimonialByIdReducer } from "./websiteForm/getTestimonialById";
import { getProductByCatIdReducer } from "./websiteForm/getProductByCatIdReducer";
import { getBusinessCatByIdReducer } from "./websiteForm/getBusinessCatByIdReducer";
import { getBusinessCatReducer } from "./websiteForm/getBusinessCatReducer";
import { getImageSliderReducer } from "./websiteForm/getImageSliderReducer";
import { getImageSliderByIdReducer } from "./websiteForm/getImageSliderByIdReducer";
import { postYourDomainReducer } from "./domainDetails/postYourDomainReducer";
import { getSubscribersReducer } from "./analytics/getSubsribersReducers";
import { getFormResponseReducer } from "./analytics/getFormResponseReducer";
import { getYourDomainReducer } from "./domainDetails/getYourDomainReducer";
import { getTemplateByIdReducer } from "./cmsAdmin/getTemplateByIdReducer";
import { addTemplateReducer } from "./cmsAdmin/addTemplateReducer";
import { updateTemplateReducer } from "./cmsAdmin/updateTemplateReducer";
import { getUpdatesReducer } from "./latestUpdates/getUpdatesReducer";
import { addUpdatesReducer } from "./latestUpdates/addUpdatesReducer";
import { getFontsReducer } from "./websiteForm/getFontsReducer";
import { counterReducer } from "./websiteForm/CounterReducer";
import { galleryReducer } from "./websiteForm/GalleryReducer";
import { sliderReducer } from "./websiteForm/sliderReducer";
import { textLinkReducer } from "./websiteForm/textLinkReducer";
import { customPageReducer } from "./websiteForm/customPageReducer";
import { imageSliderReducer } from "./websiteForm/imageSliderReducer";
import { testimonialReducer } from "./websiteForm/testimonialReducer";
import { teamReducer } from "./websiteForm/teamReducer";
import { hostWebsiteReducer } from "./domainDetails/hostWebsiteReducer";
import { addProductReducer } from "./websiteForm/addProductReducer";
import { ProductReducer } from "./websiteForm/productsReducer";
export default {
  TemplateReducerCMS,
  viewTemplateReducer,
  TemplateFieldsReducer,
  downloadTemplateReducer,
  previewTemplateReducer,
  saveTemplateReducer,
  saveImageReducer,
  ProductReducer,
  addProductReducer,
  getDetailsReducer,
  getTestimonialsReducer,
  getGalleryItemsReducer,
  getSliderReducer,
  getCounterReducer,
  getTextLinkReducer,
  getTeamReducer,
  getCustomPageReducer,
  getCounterByIdReducer,
  getTeamByIdReducer,
  getTextLinkByIdReducer,
  getCustomPageByIdReducer,
  getSliderByIdReducer,
  getGalleryByIdReducer,
  getTestimonialByIdReducer,
  getProductByCatIdReducer,
  getBusinessCatByIdReducer,
  getBusinessCatReducer,
  getImageSliderByIdReducer,
  getImageSliderReducer,
  postYourDomainReducer,
  getSubscribersReducer,
  getFormResponseReducer,
  getYourDomainReducer,
  getTemplateByIdReducer,
  addTemplateReducer,
  updateTemplateReducer,
  getUpdatesReducer,
  addUpdatesReducer,
  getFontsReducer,
  counterReducer,
  galleryReducer,
  sliderReducer,
  textLinkReducer,
  customPageReducer,
  imageSliderReducer,
  teamReducer,
  testimonialReducer,
  hostWebsiteReducer

};
