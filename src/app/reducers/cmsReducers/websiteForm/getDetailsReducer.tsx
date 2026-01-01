import {
  GET_DETAILS_REQUEST,
  GET_DETAILS_SUCCESS,
  GET_DETAILS_FAILURE,
} from "../actionTypes";

const initialState = {
  loadingPost: false,
  loadingGet: false,
  onSave: false,
  onNext: false,
  data: "",
  error: "",
};

interface actionObject {
  type: string;
  payload: any;
  method: string;
  onSave: boolean;
}

const getDetailsReducer = (state = initialState, action: actionObject) => {
  if (action.method == "get") {
    switch (action.type) {
      case GET_DETAILS_REQUEST:
        return {
          ...state,
          loadingGet: true,
          error: "",
        };
      case GET_DETAILS_SUCCESS:
        return {
          ...state,
          loadingGet: false,
          data: action.payload,
          error: "",
        };
      case GET_DETAILS_FAILURE:
        return {
          ...state,
          loadingGet: false,
          error: action.payload,
          data: "",
        };

      default:
        return state;
    }
  } else {
    switch (action.type) {
      case GET_DETAILS_REQUEST:
        return {
          ...state,
          onNext: !action.onSave ? true : null,
          onSave: action.onSave ? true : null,
          loadingPost: true,
          error: "",
        };
      case GET_DETAILS_SUCCESS:
        return {
          ...state,
          onNext: !action.onSave ? false : null,
          onSave: action.onSave ? false : null,
          loadingPost: false,
          data: action.payload,
          error: "",
        };
      case GET_DETAILS_FAILURE:
        return {
          ...state,
          onNext: !action.onSave ? false : null,
          onSave: action.onSave ? false : null,
          loadingPost: false,
          error: action.payload,
        };

      default:
        return state;
    }
  }
};

export { getDetailsReducer };
