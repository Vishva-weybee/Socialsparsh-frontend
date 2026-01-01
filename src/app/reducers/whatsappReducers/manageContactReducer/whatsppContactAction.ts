import { Dispatch } from "redux";
import { WHATSAPP_CONTACT_CREATE_FAIL, WHATSAPP_CONTACT_CREATE_REQUEST, WHATSAPP_CONTACT_CREATE_SUCCESS, WHATSAPP_GET_ALL_CONTACT_FAIL, WHATSAPP_GET_ALL_CONTACT_LIST_FAIL, WHATSAPP_GET_ALL_CONTACT_LIST_REQUEST, WHATSAPP_GET_ALL_CONTACT_LIST_SUCCESS, WHATSAPP_GET_ALL_CONTACT_REQUEST, WHATSAPP_GET_ALL_CONTACT_SUCCESS, WHATSAPP_GET_CONTACT_BY_ID_FAIL, WHATSAPP_GET_CONTACT_BY_ID_REQUEST, WHATSAPP_GET_CONTACT_BY_ID_SUCCESS, WHATSAPP_CONTACT_UPDATE_OPTIN_REQUEST, WHATSAPP_CONTACT_UPDATE_OPTIN_SUCCESS, WHATSAPP_CONTACT_UPDATE_OPTIN_FAIL, WHATSAPP_CONTACT_IMPORT_REQUEST, WHATSAPP_CONTACT_IMPORT_SUCCESS, WHATSAPP_CONTACT_IMPORT_FAIL, WHATSAPP_GET_CONTACT_MESSAGES_REQUEST, WHATSAPP_GET_CONTACT_MESSAGES_SUCCESS, WHATSAPP_GET_CONTACT_MESSAGES_FAIL} from "../actionTypes";
import { searchparam } from "@src/app/helpers/helperFunction";
import { createWhatsAppContactService, getWhatsAppContactList, getWhatsAppContactService, getWhatsAppContactById, updateWhatsAppContactService, updateWhatsAppContactOptInStatus, ImportContactsService, getContactMessagesService, getAllMessagesService } from "./whatsppContactService";



export const createWhatsAppContactAction = (data: any, callback?: Function) => async (dispatch: Dispatch) => {
  dispatch({ type: WHATSAPP_CONTACT_CREATE_REQUEST });
  try {
    const res = await createWhatsAppContactService(data);
    dispatch({ type: WHATSAPP_CONTACT_CREATE_SUCCESS, payload: res.data });
    callback && callback(null ,res.data);
  } catch (err) {
    dispatch({ type: WHATSAPP_CONTACT_CREATE_FAIL, error: err });
    callback && callback(err);
  }
};

export const updateWhatsAppContactAction = (data: any, callback?: Function) => async (dispatch: Dispatch) => {
  dispatch({ type: WHATSAPP_CONTACT_CREATE_REQUEST });
  try {
    const res = await updateWhatsAppContactService(data);
    dispatch({ type: WHATSAPP_CONTACT_CREATE_SUCCESS, payload: res.data });
    callback && callback(null ,res.data);
  } catch (err) {
    dispatch({ type: WHATSAPP_CONTACT_CREATE_FAIL, error: err });
    callback && callback(err);
  }
};

export const getUserWhatsAppContactAction = (searchObj: searchparam) => async (dispatch: Dispatch) => {
  dispatch({ type: WHATSAPP_GET_ALL_CONTACT_REQUEST , error: null });
  try {
    const res = await getWhatsAppContactService(searchObj);
    dispatch({ type: WHATSAPP_GET_ALL_CONTACT_SUCCESS, payload: res.data });
  } catch (err) {
    dispatch({ type: WHATSAPP_GET_ALL_CONTACT_FAIL, error: err });
  }
}

export const getListOfUserContactNameAction = () => async (dispatch: Dispatch) => {
  dispatch({ type: WHATSAPP_GET_ALL_CONTACT_LIST_REQUEST });
  try {
    const res = await getWhatsAppContactList();
    dispatch({ type: WHATSAPP_GET_ALL_CONTACT_LIST_SUCCESS, payload: res.data });
  } catch (err) {
    dispatch({ type: WHATSAPP_GET_ALL_CONTACT_LIST_FAIL, error: err });
  }
}

export const getWhatsAppContactByIdAction = (contactId: string) => async (dispatch: Dispatch) => {
  dispatch({ type: WHATSAPP_GET_CONTACT_BY_ID_REQUEST });
  try {
    const res = await getWhatsAppContactById(contactId);
    dispatch({ type: WHATSAPP_GET_CONTACT_BY_ID_SUCCESS, payload: res.data });
  } catch (err) {
    dispatch({ type: WHATSAPP_GET_CONTACT_BY_ID_FAIL, error: err });
  }
};

export const updateWhatsAppContactOptInAction = (contactId: number, optIn: boolean, callback?: Function) => async (dispatch: Dispatch) => {
    dispatch({ type: WHATSAPP_CONTACT_UPDATE_OPTIN_REQUEST });
    try {
        const res = await updateWhatsAppContactOptInStatus(contactId, optIn);
        dispatch({ type: WHATSAPP_CONTACT_UPDATE_OPTIN_SUCCESS, payload: res.data });
        callback && callback(null, res.data);
    } catch (err) {
        dispatch({ type: WHATSAPP_CONTACT_UPDATE_OPTIN_FAIL, error: err });
        callback && callback(err);
    }
};

export const ImportWhatsAppContactAction = (data: any, callback? : Function) => async (dispatch: Dispatch) => {
  dispatch({ type: WHATSAPP_CONTACT_IMPORT_REQUEST });
  try {
    const res = await ImportContactsService(data);
    dispatch({ type: WHATSAPP_CONTACT_IMPORT_SUCCESS, payload: res.data });
    callback && callback(null, res.data);
  } catch (err) {
    dispatch({ type: WHATSAPP_CONTACT_IMPORT_FAIL, error: err });
    callback && callback(err);
  }
};

export const getContactMessagesAction = (searchObj: searchparam, contactId: number) => async (dispatch: Dispatch) => {
  dispatch({ type: WHATSAPP_GET_CONTACT_MESSAGES_REQUEST, error: null });
  try {
    const res = await getContactMessagesService(searchObj, contactId);
    dispatch({ type: WHATSAPP_GET_CONTACT_MESSAGES_SUCCESS, payload: res.data });
  } catch (err) {
    dispatch({ type: WHATSAPP_GET_CONTACT_MESSAGES_FAIL, error: err });
  }
};

export const getAllMessagesAction = (searchObj: searchparam) => async (dispatch: Dispatch) => {
  dispatch({ type: WHATSAPP_GET_CONTACT_MESSAGES_REQUEST, error: null });
  try {
    const res = await getAllMessagesService(searchObj);
    dispatch({ type: WHATSAPP_GET_CONTACT_MESSAGES_SUCCESS, payload: res.data });
  } catch (err) {
    dispatch({ type: WHATSAPP_GET_CONTACT_MESSAGES_FAIL, error: err });
  }
};