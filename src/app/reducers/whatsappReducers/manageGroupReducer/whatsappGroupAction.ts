import { Dispatch } from "redux";
import { WHATSAPP_GET_ALL_GROUP_FAIL, WHATSAPP_GET_ALL_GROUP_LIST_FAIL, WHATSAPP_GET_ALL_GROUP_LIST_REQUEST, WHATSAPP_GET_ALL_GROUP_LIST_SUCCESS, WHATSAPP_GET_ALL_GROUP_REQUEST, WHATSAPP_GET_ALL_GROUP_SUCCESS, WHATSAPP_GET_GROUP_BY_ID_FAIL, WHATSAPP_GET_GROUP_BY_ID_REQUEST, WHATSAPP_GET_GROUP_BY_ID_SUCCESS, WHATSAPP_GROUP_CREATE_FAIL, WHATSAPP_GROUP_CREATE_REQUEST, WHATSAPP_GROUP_CREATE_SUCCESS, WHATSAPP_CLEAR_SELECTED_GROUP } from "../actionTypes";
import { createWhatsAppGroupService, getWhatsAppGroupById, getWhatsAppGroupList, getWhatsAppGroupService, updateWhatsAppGroupService } from "./whatsappGroupService";
import { searchparam } from "@src/app/helpers/helperFunction";



export const createWhatsAppGroupAction = (data: any, callback?: Function) => async (dispatch: Dispatch) => {
  dispatch({ type: WHATSAPP_GROUP_CREATE_REQUEST });
  try {
    const res = await createWhatsAppGroupService(data);
    dispatch({ type: WHATSAPP_GROUP_CREATE_SUCCESS, payload: res.data });
    callback && callback(null ,res.data);
  } catch (err) {
    dispatch({ type: WHATSAPP_GROUP_CREATE_FAIL, error: err });
    callback && callback(err);
  }
};

export const UpdateWhatsAppGroupAction = (data: any, callback?: Function) => async (dispatch: Dispatch) => {
  dispatch({ type: WHATSAPP_GROUP_CREATE_REQUEST });
  try {
    const res = await updateWhatsAppGroupService(data);
    dispatch({ type: WHATSAPP_GROUP_CREATE_SUCCESS, payload: res.data });
    callback && callback(null ,res.data);
  } catch (err) {
    dispatch({ type: WHATSAPP_GROUP_CREATE_FAIL, error: err });
    callback && callback(err);
  }
};

export const getUserWhatsAppGroupAction = (searchObj: searchparam) => async (dispatch: Dispatch) => {
  dispatch({ type: WHATSAPP_GET_ALL_GROUP_REQUEST , error: null });
  try {
    const res = await getWhatsAppGroupService(searchObj);
    dispatch({ type: WHATSAPP_GET_ALL_GROUP_SUCCESS, payload: res.data });
  } catch (err : any) {
    dispatch({ type: WHATSAPP_GET_ALL_GROUP_FAIL, error: err });
  }
}

export const getListOfUserGroupNameAction = () => async (dispatch: Dispatch) => {
  dispatch({ type: WHATSAPP_GET_ALL_GROUP_LIST_REQUEST });
  try {
    const res = await getWhatsAppGroupList();
    dispatch({ type: WHATSAPP_GET_ALL_GROUP_LIST_SUCCESS, payload: res.data });
  } catch (err) {
    dispatch({ type: WHATSAPP_GET_ALL_GROUP_LIST_FAIL, error: err });
  }
}
export const getWhatsAppGroupByIdAction = (groupId: string) => async (dispatch: Dispatch) => {
  dispatch({ type: WHATSAPP_GET_GROUP_BY_ID_REQUEST });
  try {
    const res = await getWhatsAppGroupById(groupId);
    dispatch({ type: WHATSAPP_GET_GROUP_BY_ID_SUCCESS, payload: res.data });
  } catch (err) {
    dispatch({ type: WHATSAPP_GET_GROUP_BY_ID_FAIL, error: err });
  }
};

export const clearSelectedGroup = () => (dispatch: Dispatch) => {
  dispatch({ type: WHATSAPP_CLEAR_SELECTED_GROUP });
};