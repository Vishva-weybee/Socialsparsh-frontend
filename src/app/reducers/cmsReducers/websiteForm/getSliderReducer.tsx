import {
  GET_SLIDER_REQUEST,
  GET_SLIDER_SUCCESS,
  GET_SLIDER_FAILURE,
} from "../actionTypes";

const initialState = {
  loading: false,
  slider: "",
  error: "",
};

interface actionObject {
  type: string;
  payload: any;
}

const getSliderReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case GET_SLIDER_REQUEST:
      return {
        ...state,
        loading: true,
        error: "",
      };
    case GET_SLIDER_SUCCESS:
      return {
        ...state,
        loading: false,
        slider: action.payload,
        error: "",
      };
    case GET_SLIDER_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
        slider: "",
      };

    default:
      return state;
  }
};

export { getSliderReducer };
