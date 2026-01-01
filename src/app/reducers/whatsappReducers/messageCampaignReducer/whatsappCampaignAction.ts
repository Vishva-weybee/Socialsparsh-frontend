import { Dispatch } from "redux";
import { WHATSAPP_CAMPAIGN_CREATE_FAIL, WHATSAPP_CAMPAIGN_CREATE_REQUEST, WHATSAPP_CAMPAIGN_CREATE_SUCCESS, WHATSAPP_GET_ALL_WHATSAPP_CAMPAIGN_DETAIL_FAIL, WHATSAPP_GET_ALL_WHATSAPP_CAMPAIGN_DETAIL_REQUEST, WHATSAPP_GET_ALL_WHATSAPP_CAMPAIGN_DETAIL_SUCCESS, WHATSAPP_GET_ALL_WHATSAPP_CAMPAIGN_FAIL, WHATSAPP_GET_ALL_WHATSAPP_CAMPAIGN_REQUEST, WHATSAPP_GET_ALL_WHATSAPP_CAMPAIGN_SUCCESS } from "../actionTypes";
import { createWhatsAppCampaignService, getWhatsAppCampaignDetailsService, getWhatsAppCampaignService, pauseWhatsAppCampaignService, resumeWhatsAppCampaignService, resendFailedWhatsAppCampaignService } from "./whatsappCampaignService";
import { searchparam, showToastMessageSuccess, showToastMessageFailure } from "@src/app/helpers/helperFunction";


export const createWhatsAppCampaignAction = (data: any, callback?: Function) => async (dispatch: Dispatch) => {
  dispatch({ type: WHATSAPP_CAMPAIGN_CREATE_REQUEST });
  try {
    const res = await createWhatsAppCampaignService(data);
    dispatch({ type: WHATSAPP_CAMPAIGN_CREATE_SUCCESS, payload: res.data });
    callback && callback(null ,res.data);
  } catch (err) {
    dispatch({ type: WHATSAPP_CAMPAIGN_CREATE_FAIL, error: err });
    callback && callback(err);
  }
};


export const getUserWhatsAppCampaignAction = (searchObj: searchparam) => async (dispatch: Dispatch) => {
  dispatch({ type: WHATSAPP_GET_ALL_WHATSAPP_CAMPAIGN_REQUEST , error: null });
  try {
    const res = await getWhatsAppCampaignService(searchObj);
    dispatch({ type: WHATSAPP_GET_ALL_WHATSAPP_CAMPAIGN_SUCCESS, payload: res.data });
  } catch (err) {
    dispatch({ type: WHATSAPP_GET_ALL_WHATSAPP_CAMPAIGN_FAIL, error: err });
  }
}

export const getUserWhatsAppCampaignDetailAction = (searchObj: searchparam , campaignId : number) => async (dispatch: Dispatch) => {
dispatch({ type: WHATSAPP_GET_ALL_WHATSAPP_CAMPAIGN_DETAIL_REQUEST, error: null });
  try {
    const res = await getWhatsAppCampaignDetailsService(searchObj , campaignId);
    dispatch({ type: WHATSAPP_GET_ALL_WHATSAPP_CAMPAIGN_DETAIL_SUCCESS, payload: res.data });
  } catch (err) {
    dispatch({ type: WHATSAPP_GET_ALL_WHATSAPP_CAMPAIGN_DETAIL_FAIL, error: err });
  }
}

export const pauseWhatsAppCampaignAction = (campaignId: number, callback?: Function) => async (dispatch: Dispatch) => {
  try {
    const res = await pauseWhatsAppCampaignService(campaignId);
    if (res.data.success) {
      showToastMessageSuccess(res.data.message || "Campaign paused successfully");
      callback && callback(null, res.data);
    } else {
      showToastMessageFailure(res.data.message || "Failed to pause campaign");
      callback && callback(res.data);
    }
  } catch (err: any) {
    const errorMessage = err?.response?.data?.message || err?.message || "Failed to pause campaign";
    showToastMessageFailure(errorMessage);
    callback && callback(err);
  }
};

export const resumeWhatsAppCampaignAction = (campaignId: number, callback?: Function) => async (dispatch: Dispatch) => {
  try {
    const res = await resumeWhatsAppCampaignService(campaignId);
    if (res.data.success) {
      showToastMessageSuccess(res.data.message || "Campaign resumed successfully");
      callback && callback(null, res.data);
    } else {
      showToastMessageFailure(res.data.message || "Failed to resume campaign");
      callback && callback(res.data);
    }
  } catch (err: any) {
    const errorMessage = err?.response?.data?.message || err?.message || "Failed to resume campaign";
    showToastMessageFailure(errorMessage);
    callback && callback(err);
  }
};

export const resendFailedWhatsAppCampaignAction = (campaignId: number, callback?: Function) => async (dispatch: Dispatch) => {
  try {
    const res = await resendFailedWhatsAppCampaignService(campaignId);
    if (res.data.success) {
      showToastMessageSuccess(res.data.message || "Failed messages resend initiated successfully");
      callback && callback(null, res.data);
    } else {
      showToastMessageFailure(res.data.message || "Failed to resend failed messages");
      callback && callback(res.data);
    }
  } catch (err: any) {
    const errorMessage = err?.response?.data?.message || err?.message || "Failed to resend failed messages";
    showToastMessageFailure(errorMessage);
    callback && callback(err);
  }
};
