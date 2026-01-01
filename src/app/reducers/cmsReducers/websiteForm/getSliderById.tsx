import {
  GET_SLIDER_BY_ID_FAILURE,
  GET_SLIDER_BY_ID_SUCCESS,
  GET_SLIDER_BY_ID_REQUEST,
} from "../actionTypes";

const initialState = {
  loading: false,
  slideById: "",
  error: "",
};

interface actionObject {
  type: string;
  payload: any;
}

const getSliderByIdReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case GET_SLIDER_BY_ID_REQUEST:
      return {
        ...state,
        loading: true,
        error: "",
      };
    case GET_SLIDER_BY_ID_SUCCESS:
      return {
        ...state,
        loading: false,
        slideById: action.payload,
        error: "",
      };
    case GET_SLIDER_BY_ID_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
        slideById: "",
      };

    default:
      return state;
  }
};

export { getSliderByIdReducer };
