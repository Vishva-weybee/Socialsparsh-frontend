import { DOWNLOAD_TEMPLATE_FAILURE, DOWNLOAD_TEMPLATE_REQUEST, DOWNLOAD_TEMPLATE_SUCCESS } from "../actionTypes";

const initialState = {
  loading: false,
  downloadTemplate: null,
  error: "",
};

interface actionObject {
  type: string;
  payload: any;
}

const downloadTemplateReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case DOWNLOAD_TEMPLATE_REQUEST:
      return {
        ...state,
        loading: true,
      };
    case DOWNLOAD_TEMPLATE_SUCCESS:
      return {
        ...state,
        loading: false,
        error: "",
        downloadTemplate: action.payload,
      };
    case DOWNLOAD_TEMPLATE_FAILURE:
      return {
        ...state,
        loading: false,
        downloadTemplate: "",
        error: action.payload,
      };
    default:
      return state;
  }
};

export { downloadTemplateReducer }; // aa joi lyo
