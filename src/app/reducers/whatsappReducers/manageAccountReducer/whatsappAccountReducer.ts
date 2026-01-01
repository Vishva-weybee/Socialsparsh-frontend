import { AnyAction } from 'redux';
import { WHATSAPP_ACCOUNT_CONNECT_FAIL, WHATSAPP_ACCOUNT_CONNECT_REQUEST, WHATSAPP_ACCOUNT_CONNECT_SUCCESS, WHATSAPP_ACCOUNT_DISCONNECT_FAIL, WHATSAPP_ACCOUNT_DISCONNECT_REQUEST, WHATSAPP_ACCOUNT_DISCONNECT_SUCCESS, WHATSAPP_ACCOUNT_GET_FAIL, WHATSAPP_ACCOUNT_GET_REQUEST, WHATSAPP_ACCOUNT_GET_SUCCESS } from '../actionTypes';

export interface WhatsAppAccountState {
  loading: boolean;
  error: any;
  account: any;
}

const initialState: WhatsAppAccountState = {
  loading: false,
  error: null,
  account: null,
};

export default function whatsappAccountReducer(
  state = initialState,
  action: AnyAction
): WhatsAppAccountState {
  switch (action.type) {
    case WHATSAPP_ACCOUNT_CONNECT_REQUEST:
    case WHATSAPP_ACCOUNT_GET_REQUEST:
    case WHATSAPP_ACCOUNT_DISCONNECT_REQUEST:
      return { ...state, loading: true, error: null };

    case WHATSAPP_ACCOUNT_CONNECT_SUCCESS:
    case WHATSAPP_ACCOUNT_GET_SUCCESS:
      return { ...state, loading: false, account: action.payload, error: null };

    case WHATSAPP_ACCOUNT_DISCONNECT_SUCCESS:
      return { ...state, loading: false, account: null, error: null };

    case WHATSAPP_ACCOUNT_CONNECT_FAIL:
    case WHATSAPP_ACCOUNT_GET_FAIL:
    case WHATSAPP_ACCOUNT_DISCONNECT_FAIL:
      return { ...state, loading: false, error: action.error, account: null };

    default:
      return state;
  }
}