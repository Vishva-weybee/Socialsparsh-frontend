import {
  GET_TEMPLATE_LAYOUT_BY_ID_FAILURE,
  GET_TEMPLATE_LAYOUT_BY_ID_SUCCESS,
  GET_TEMPLATE_LAYOUT_BY_ID_REQUEST,
  GET_DOWNLOAD_TEMPLATE_LAYOUT_BY_ID_REQUEST,
  GET_DOWNLOAD_TEMPLATE_LAYOUT_BY_ID_SUCCESS,
  GET_DOWNLOAD_TEMPLATE_LAYOUT_BY_ID_FAILURE
} from "../actionTypes";

const initialState = {
  loading: false,
  frameDAta: {},
  error: "",
};

interface actionObject {
  type: string;
  payload: any;
}

const getFrameDatabyIdReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case GET_TEMPLATE_LAYOUT_BY_ID_REQUEST:
      return {
        ...state,
        loading: true,
        frameDAta: {},
        error: "",
      };
    case GET_TEMPLATE_LAYOUT_BY_ID_SUCCESS:
      return {
        ...state,
        loading: false,
        error: "",
        frameDAta: action.payload,
      };
    case GET_TEMPLATE_LAYOUT_BY_ID_FAILURE:
      return {
        ...state,
        loading: false,
        frameDAta: {},
        error: action.payload,
      };
    default:
      return state;
  }
};

const getDownloadFrameDatabyIdReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case GET_DOWNLOAD_TEMPLATE_LAYOUT_BY_ID_REQUEST:
      return {
        ...state,
        loading: true,
        frameDAta: {},
        error: "",
      };
    case GET_DOWNLOAD_TEMPLATE_LAYOUT_BY_ID_SUCCESS:
      return {
        ...state,
        loading: false,
        error: "",
        frameDAta: action.payload,
      };
    case GET_DOWNLOAD_TEMPLATE_LAYOUT_BY_ID_FAILURE:
      return {
        ...state,
        loading: false,
        frameDAta: {},
        error: action.payload,
      };
    default:
      return state;
  }
};

export { getFrameDatabyIdReducer,getDownloadFrameDatabyIdReducer };
