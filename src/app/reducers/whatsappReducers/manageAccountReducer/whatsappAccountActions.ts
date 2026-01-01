import { Dispatch } from 'redux';
import {
  connectWhatsAppAccountService,
  getWhatsAppAccountService,
  disconnectWhatsAppAccountService,
} from './whatsappAccountService';

import { WHATSAPP_ACCOUNT_CONNECT_FAIL, WHATSAPP_ACCOUNT_CONNECT_REQUEST, WHATSAPP_ACCOUNT_CONNECT_SUCCESS, WHATSAPP_ACCOUNT_DISCONNECT_FAIL, WHATSAPP_ACCOUNT_DISCONNECT_REQUEST, WHATSAPP_ACCOUNT_DISCONNECT_SUCCESS, WHATSAPP_ACCOUNT_GET_FAIL, WHATSAPP_ACCOUNT_GET_REQUEST, WHATSAPP_ACCOUNT_GET_SUCCESS } from '../actionTypes';

export const connectWhatsAppAccountAction = (data: any, callback?: Function) => async (dispatch: Dispatch) => {
  dispatch({ type: WHATSAPP_ACCOUNT_CONNECT_REQUEST });
  try {
    const res = await connectWhatsAppAccountService(data);
    dispatch({ type: WHATSAPP_ACCOUNT_CONNECT_SUCCESS, payload: res.data });
    if (callback) callback(res.data);
  } catch (err) {
    dispatch({ type: WHATSAPP_ACCOUNT_CONNECT_FAIL, error: err });
    if (callback) callback(null, err);
  }
};

export const getWhatsAppAccountAction = (callback?: Function) => async (dispatch: Dispatch) => {
  dispatch({ type: WHATSAPP_ACCOUNT_GET_REQUEST });
  try {
    const res = await getWhatsAppAccountService();
    dispatch({ type: WHATSAPP_ACCOUNT_GET_SUCCESS, payload: res.data });
    if (callback) callback(res.data);
  } catch (err) {
    dispatch({ type: WHATSAPP_ACCOUNT_GET_FAIL, error: err });
    if (callback) callback(null, err);
  }
};

export const disconnectWhatsAppAccountAction = (callback?: Function) => async (dispatch: Dispatch) => {
  dispatch({ type: WHATSAPP_ACCOUNT_DISCONNECT_REQUEST });
  try {
    await disconnectWhatsAppAccountService();
    dispatch({ type: WHATSAPP_ACCOUNT_DISCONNECT_SUCCESS });
    if (callback) callback(true);
  } catch (err) {
    dispatch({ type: WHATSAPP_ACCOUNT_DISCONNECT_FAIL, error: err });
    if (callback) callback(false, err);
  }
};
