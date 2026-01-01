import { Dispatch } from "redux";
import { GET_ALL_TEMPLATE_FAILURE, GET_ALL_TEMPLATE_REQUEST, GET_ALL_TEMPLATE_SUCCESS, REGISTER_TEMPLATE_FAILURE, REGISTER_TEMPLATE_REQUEST, REGISTER_TEMPLATE_SUCCESS, SYNC_TEMPLATE_FAILURE, SYNC_TEMPLATE_REQUEST, SYNC_TEMPLATE_SUCCESS, WHATSAPP_TEMPLATE_LIST_FAILURE, WHATSAPP_TEMPLATE_LIST_REQUEST, WHATSAPP_TEMPLATE_LIST_SUCCESS } from "../actionTypes";
import { getWhatsAppTemplateDetailsList, getWhatsAppTemplateList, getWhatsAppTemplates, RegisterMessageTemplate, syncWhatsAppTemplates } from "./messageTemplateService";
import { searchparam } from "@src/app/helpers/helperFunction";


export const registerTemplateAction = (data: any, callback?: Function) => async (dispatch: Dispatch) => {
    dispatch({ type: REGISTER_TEMPLATE_REQUEST });
    try {
        const response = await RegisterMessageTemplate(data);
        dispatch({ type: REGISTER_TEMPLATE_SUCCESS, payload: response.data });
        callback && callback(null, response.data);
    } catch (error: any) {
        dispatch({
            type: REGISTER_TEMPLATE_FAILURE,
            payload: error?.response?.data?.error?.errorMessage || error.message || 'Something went wrong',
        });
        callback && callback(error);
    }
};

export const getRegisteredTemplateAction = (searchObj: searchparam) => {
    return async (dispatch: any) => {
        dispatch({ type: GET_ALL_TEMPLATE_REQUEST });
        await getWhatsAppTemplates(searchObj).then(
            (result: any) =>
                dispatch({ type: GET_ALL_TEMPLATE_SUCCESS, payload: result.data }),
            (error: any) =>
                dispatch({ type: GET_ALL_TEMPLATE_FAILURE, payload: error.message })
        );
    };
};

export const getRegisteredTemplateListAction = () => async (dispatch: Dispatch) => {
    dispatch({ type: WHATSAPP_TEMPLATE_LIST_REQUEST });
    try {
        const response = await getWhatsAppTemplateDetailsList();
        dispatch({ type: WHATSAPP_TEMPLATE_LIST_SUCCESS, payload: response.data });
    } catch (error: any) {
        dispatch({
            type: WHATSAPP_TEMPLATE_LIST_FAILURE,
            payload: error?.response?.data?.error?.errorMessage || error.message || 'Something went wrong',
        });
    }
};

export const syncRegisteredTemplateAction = (callback?: Function) => async (dispatch: Dispatch) => {
    dispatch({ type: SYNC_TEMPLATE_REQUEST });
    try {
        const response = await syncWhatsAppTemplates();
        dispatch({ type: SYNC_TEMPLATE_SUCCESS, payload: response.data });
        callback && callback(null);
    } catch (error: any) {
        dispatch({
            type: SYNC_TEMPLATE_FAILURE,
            payload: error?.response?.data?.error?.errorMessage || error.message || 'Something went wrong',
        });
        callback && callback(error);
    }
};


export const getTemplateListAction = () => async (dispatch: Dispatch) => {
    dispatch({ type: WHATSAPP_TEMPLATE_LIST_REQUEST });
    try {
        const response = await getWhatsAppTemplateList();
        dispatch({ type: WHATSAPP_TEMPLATE_LIST_SUCCESS, payload: response.data });
    } catch (error: any) {
        dispatch({
            type: WHATSAPP_TEMPLATE_LIST_FAILURE,
            payload: error?.response?.data?.error?.errorMessage || error.message || 'Something went wrong',
        });
    }
};