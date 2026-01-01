import {
  REGISTER_TEMPLATE_REQUEST,
  REGISTER_TEMPLATE_SUCCESS,
  REGISTER_TEMPLATE_FAILURE,
  GET_ALL_TEMPLATE_REQUEST,
  GET_ALL_TEMPLATE_SUCCESS,
  GET_ALL_TEMPLATE_FAILURE,
  SYNC_TEMPLATE_REQUEST,
  SYNC_TEMPLATE_SUCCESS,
  SYNC_TEMPLATE_FAILURE,
} from './../actionTypes';

interface TemplateState {
  loading: boolean;
  data: any;
  error: string | null;
}

const initialState: TemplateState = {
  loading: false,
  data: null,
  error: null,
};

export default function whatsAppTemplateReducer(state = initialState, action: any): TemplateState {
  switch (action.type) {
    case REGISTER_TEMPLATE_REQUEST:
    case GET_ALL_TEMPLATE_REQUEST:
      return { ...state, loading: true, error: null, data: null };
    case REGISTER_TEMPLATE_SUCCESS:
    case GET_ALL_TEMPLATE_SUCCESS:
      return { ...state, loading: false, data: action.payload };
    case REGISTER_TEMPLATE_FAILURE:
    case GET_ALL_TEMPLATE_FAILURE:
      return { ...state, loading: false, error: action.payload, data: null };
    default:
      return state;
  }
};

