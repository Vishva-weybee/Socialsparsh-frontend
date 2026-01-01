import {
  GET_IMAGE_SLIDER_BY_ID_REQUEST,
  GET_IMAGE_SLIDER_BY_ID_FAILURE,
  GET_IMAGE_SLIDER_BY_ID_SUCCESS,
} from "../actionTypes";

const initialState = {
  loading: false,
  imageSliderById: "",
  error: "",
};

interface actionObject {
  type: string;
  payload: any;
}

const getImageSliderByIdReducer = (
  state = initialState,
  action: actionObject
) => {
  switch (action.type) {
    case GET_IMAGE_SLIDER_BY_ID_REQUEST:
      return {
        ...state,
        loading: true,
        error: "",
      };
    case GET_IMAGE_SLIDER_BY_ID_SUCCESS:
      return {
        ...state,
        loading: false,
        imageSliderById: action.payload,
        error: "",
      };
    case GET_IMAGE_SLIDER_BY_ID_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
        imageSliderById: "",
      };

    default:
      return state;
  }
};

export { getImageSliderByIdReducer };
