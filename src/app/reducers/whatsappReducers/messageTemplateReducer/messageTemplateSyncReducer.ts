import {
  SYNC_TEMPLATE_REQUEST,
  SYNC_TEMPLATE_SUCCESS,
  SYNC_TEMPLATE_FAILURE,
} from '../actionTypes';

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

export default function messageTemplateSyncReducer(state = initialState, action: any): TemplateState {
  switch (action.type) {
    case SYNC_TEMPLATE_REQUEST:
      return { ...state, loading: true, error: null, data: null };
    case SYNC_TEMPLATE_SUCCESS:
      return { ...state, loading: false, data: action.payload };
    case SYNC_TEMPLATE_FAILURE:
      return { ...state, loading: false, error: action.payload, data: null };
    default:
      return state;
  }
};

