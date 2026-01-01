import moment from "moment";
import {
  fetchFailure,
  fetchRequest,
  fetchSuccess,
} from "../botReducers/MyBot/myBotactions";
import {
  ADD_CAMPAIGN_FAILURE,
  ADD_CAMPAIGN_REQUEST,
  ADD_CAMPAIGN_SUCCESS,
  DELETE_CAMPAIGN_FAILURE,
  DELETE_CAMPAIGN_REQUEST,
  DELETE_CAMPAIGN_SUCCESS,
  EXPORT_CAMPAIGN_VISITOR_FAILURE,
  EXPORT_CAMPAIGN_VISITOR_REQUEST,
  EXPORT_CAMPAIGN_VISITOR_SUCCESS,
  GET_ALL_CAMPAIGN_FAILURE,
  GET_ALL_CAMPAIGN_REQUEST,
  GET_ALL_CAMPAIGN_SUCCESS,
  GET_CAMPAIGN_FAILURE,
  GET_CAMPAIGN_REQUEST,
  GET_CAMPAIGN_SUCCESS,
  GET_CAMPAIGN_VISITOR_FAILURE,
  GET_CAMPAIGN_VISITOR_REQUEST,
  GET_CAMPAIGN_VISITOR_SUCCESS,
} from "./actionTypes";
import {
  AddNewCampaign,
  DeleteCampaignById,
  GetAllCampaign,
  GetCampaignById,
  GetCampaignVisitors,
} from "./campaignService";
import {
  getSearchQueryString,
  searchparam,
} from "@src/app/helpers/helperFunction";
import axios from "axios";
import { CMS_SUBSCRIBERS_EXPORT } from "@src/app/helpers/config";

export const addNewCampaignAction = (
  data: any,
  successCall: Function = () => {},
  failCall: Function = () => {}
) => {
  return async (dispatch: any) => {
    dispatch(fetchRequest(ADD_CAMPAIGN_REQUEST));
    await AddNewCampaign(data).then(
      (result: any) => {
        dispatch(fetchSuccess(ADD_CAMPAIGN_SUCCESS, result));
        successCall();
      },
      (error: any) => {
        dispatch(fetchFailure(ADD_CAMPAIGN_FAILURE, error));
        failCall(error?.response?.data?.message);
      }
    );
  };
};

export const getAllCampaignAction = (searchObj: any) => {
  return (dispatch: any) => {
    dispatch(fetchRequest(GET_ALL_CAMPAIGN_REQUEST));
    GetAllCampaign(searchObj).then(
      (result: any) => {
        dispatch(fetchSuccess(GET_ALL_CAMPAIGN_SUCCESS, result));
      },
      (error: any) => {
        dispatch(fetchFailure(GET_ALL_CAMPAIGN_FAILURE, error));
      }
    );
  };
};

export const getCampaignByIdAction = (id: string) => {
  return async (dispatch: any) => {
    dispatch(fetchRequest(GET_CAMPAIGN_REQUEST));
    await GetCampaignById(id).then(
      (result: any) => {
        dispatch(fetchSuccess(GET_CAMPAIGN_SUCCESS, result));
      },
      (error: any) => {
        dispatch(fetchFailure(GET_CAMPAIGN_FAILURE, error));
      }
    );
  };
};

export const deleteCampaignByIdAction = (
  id: string,
  successCall: any = () => {},
  failCall: any = () => {}
) => {
  return async (dispatch: any) => {
    dispatch(fetchRequest(DELETE_CAMPAIGN_REQUEST));
    await DeleteCampaignById(id).then(
      (result: any) => {
        dispatch(fetchSuccess(DELETE_CAMPAIGN_SUCCESS, result));
        successCall();
      },
      (error: any) => {
        dispatch(fetchFailure(DELETE_CAMPAIGN_FAILURE, error));
        failCall();
      }
    );
  };
};

export const getCampaignVisitorAction = (
  campaignId: string | Number,
  searchObj: searchparam
) => {
  return (dispatch: any) => {
    dispatch(fetchRequest(GET_CAMPAIGN_VISITOR_REQUEST));
    GetCampaignVisitors(campaignId, searchObj).then(
      (result: any) => {
        dispatch(fetchSuccess(GET_CAMPAIGN_VISITOR_SUCCESS, result));
      },
      (error: any) => {
        dispatch(fetchFailure(GET_CAMPAIGN_VISITOR_FAILURE, error));
      }
    );
  };
};
