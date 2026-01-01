import { tagReducer } from "./tag/tagReducer";
import { tagListReducer } from "./tag/tagListReducer";
import { categoryReducer } from "./category/categoryReducer";
import { subCategoryReducer } from "./category/categoryReducer";
import { getTagReducer } from "./tag/getTagReducer";
import { updateTagReducer } from "./tag/updateTagReducer";
import { updateCategoryReducer } from "./category/updateCategoryReducer";
import { updateSubCategoryReducer } from "./category/updateCategoryReducer";
import { getCategoryReducer } from "./category/getCategoryReducer";
import { getSubCategoryReducer } from "./category/getCategoryReducer";
import { categoryListReducer } from "./category/categoryListReducer";
import { subCategoryListSocialReducer } from "./category/categoryListReducer";
import { templateFieldTypeReducer } from "./templateField/templateFieldTypeReducer";
import { templateFieldReducer } from "./templateField/templateFieldReducer";
import { getTemplateFieldReducer } from "./templateField/getTemplateFieldReducer";
import { templateFieldListReducer } from "./templateField/templateFieldListReducer";
import { updateTemplateFieldReducer } from "./templateField/updateTemplateFieldReducer";
import { updateTemplateFieldStatusReducer } from "./templateField/updateTemplateFieldStatusReducer";
import { updateTagStatusReducer } from "./tag/updateTagStatusReducer";
import { updateCategoryStatusReducer } from "./category/updateCategoryStatusReducer";
import { templateReducer } from "./template/templateReducer";
import { templateListReducer } from "./template/templateListReducer";
import { getTemplateReducer } from "./template/getTemplateReducer";
import { updateTemplateReducer } from "./template/updateTemplateReducer";
import { getActiveTagReducer } from "./template/getActiveTag";
import { getActiveCategoryReducer } from "./template/getActiveCategory";
import { getActiveSubCategoryReducer } from "./template/getActiveCategory";
import { getSelectedSubCategoryReducer } from "./template/getActiveCategory";
import { getAllLanguagesReducer } from "./template/getActiveCategory";
import { getAllColoursReducer } from "./template/getActiveCategory";
import { updateTemplateStatusReducer } from "./template/updateTemplateStatusReducer";
import { updateTemplateLayoutReducer } from "./template/updateTemplateLayout";
import { getTemplateLayoutReducer } from "./template/getTemplateLayout";
import { fontFamilyReducer } from "./template/fontFamilyReducer";
import { postToSocialChannelReducer } from "./connectAccount/postToSocialChannelReducer";
import {
  brandInformationDataReducer,
  brandInformationReducer,
} from "./brandInformation/brandInformationReducer";
import { getBrandInformationReducer } from "./brandInformation/getBrandInformationReducer";
import { updateBrandInformationReducer } from "./brandInformation/updateBrandInformationReducer";
import { userTemplateReducer } from "./userPanelTemplate/userTemplateReducer";
import { userTemplateByIDReducer } from "./userPanelTemplate/userTemplateReducer";
import { downloadTemplateReducer } from "./userPanelTemplate/downloadTemplateReducer";
import { downloadParameterReducer } from "./downloadTemplateParameter/downloadParameterReducer";
import { getframeDataReducer } from "./template/getFrameDataReducer";
import { getNFCframeDataReducer } from "./template/getNFCFrameDataReducer";
import {
  getFrameDatabyIdReducer,
  getDownloadFrameDatabyIdReducer,
} from "./template/getFrameDatabyIdReducer";

import { getNFCFrameDatabyIdReducer } from "./template/getNFCFrameDatabyIdReducer";
import { connectAccountReducer } from "./connectAccount/connectAccountReducer";
import { postListReducer } from "./postListing/postListingReducer";
import { getPostReducer } from "./postListing/getPostReducer";
import { UpcomingEventsReducer } from "./ui/upcomingEventsReducer";
import { CategoryListingReducer } from "./ui/categoryListingReducer";
import { getPlatformsReducer } from "./addPost/getPlatformsReducer";
import { addPostReducer } from "./addPost/addPostReducer";
import { RelatedCategoryReducer } from "./ui/relatedCategoryReducer";
import { getCaptionBySubCategoryReducer } from "../socialReducers/Captions/getCaptionBySubCategoryReducer";
import { templateByCategoryReducer } from "./ui/templateByCategoryReducer";
import { subCategoryListReducer } from "./ui/subCategoryListReducer";
import { templateDetailsReducer } from "./ui/templateDetailsReducer";
import { relatedSubCategoryReducer } from "./ui/relatedSubCategoryReducer";
import { selectedPlatformReducer } from "./addPost/seelctedPlatformReducer";
import { getCaptionByTemplateReducer } from "../socialReducers/Captions/getCaptionBySubCategoryReducer";
import { captionReducer } from "./addPost/captionReducer";
import { postFrameDataReducer } from "./template/postFrameDataReducer";
import { assignFrameReducer } from "./template/assignFrameReducer";
import { postDeleteReducer } from "./postListing/postDeleteReducer";
import { NFCfontFamilyReducer } from "./template/NFCfontFamilyReducer";
import { postNFCFrameDataReducer } from "./template/postNFCFrameDataReducer";
import {NFCCardDownloadDataReducer} from "./template/NFCCardDownloadDataReducer"
export default {
  tagReducer,
  categoryReducer,
  subCategoryReducer,
  updateSubCategoryReducer,
  getActiveSubCategoryReducer,
  tagListReducer,
  getTagReducer,
  updateTagReducer,
  updateCategoryReducer,
  getCategoryReducer,
  getSubCategoryReducer,
  categoryListReducer,
  getCaptionBySubCategoryReducer,
  templateReducer,
  relatedSubCategoryReducer,
  templateFieldTypeReducer,
  templateFieldReducer,
  getTemplateFieldReducer,
  templateFieldListReducer,
  updateTemplateFieldReducer,
  updateTemplateFieldStatusReducer,
  updateTagStatusReducer,
  updateCategoryStatusReducer,
  templateListReducer,
  getTemplateReducer,
  getframeDataReducer,
  getNFCframeDataReducer,
  getFrameDatabyIdReducer,
  getNFCFrameDatabyIdReducer,
  getDownloadFrameDatabyIdReducer,
  updateTemplateReducer,
  getActiveTagReducer,
  getActiveCategoryReducer,
  getAllLanguagesReducer,
  getAllColoursReducer,
  updateTemplateStatusReducer,
  updateTemplateLayoutReducer,
  getTemplateLayoutReducer,
  fontFamilyReducer,
  NFCfontFamilyReducer,
  brandInformationReducer,
  getBrandInformationReducer,
  updateBrandInformationReducer,
  userTemplateReducer,
  userTemplateByIDReducer,
  downloadTemplateReducer,
  downloadParameterReducer,
  brandInformationDataReducer,
  connectAccountReducer,
  postListReducer,
  getPostReducer,
  selectedPlatformReducer,
  UpcomingEventsReducer,
  CategoryListingReducer,
  RelatedCategoryReducer,
  getPlatformsReducer,
  addPostReducer,
  subCategoryListReducer,
  templateByCategoryReducer,
  templateDetailsReducer,
  subCategoryListSocialReducer,
  getCaptionByTemplateReducer,
  captionReducer,
  getSelectedSubCategoryReducer,
  postToSocialChannelReducer,
  postFrameDataReducer,
  postNFCFrameDataReducer,
  postDeleteReducer,
  assignFrameReducer,
  NFCCardDownloadDataReducer
};
