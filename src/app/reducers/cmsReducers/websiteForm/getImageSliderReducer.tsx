import {
  GET_IMAGE_SLIDER_REQUEST,
  GET_IMAGE_SLIDER_SUCCESS,
  GET_IMAGE_SLIDER_FAILURE,
} from "../actionTypes";

const initialState = {
  loading: false,
  imageSlider: "",
  error: "",
};

interface actionObject {
  type: string;
  payload: any;
}

const getImageSliderReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case GET_IMAGE_SLIDER_REQUEST:
      return {
        ...state,
        loading: true,
        error: "",
      };
    case GET_IMAGE_SLIDER_SUCCESS:
      return {
        ...state,
        loading: false,
        imageSlider: action.payload,
        error: "",
      };
    case GET_IMAGE_SLIDER_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
        imageSlider: "",
      };

    default:
      return state;
  }
};

export { getImageSliderReducer };
