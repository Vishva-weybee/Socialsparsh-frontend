import {
  ADD_IMAGE_SLIDER_FAILURE,
  ADD_IMAGE_SLIDER_SUCCESS,
  ADD_IMAGE_SLIDER_REQUEST,
  DELETE_IMAGE_SLIDER_FAILURE,
  DELETE_IMAGE_SLIDER_SUCCESS,
  DELETE_IMAGE_SLIDER_REQUEST,
} from "../actionTypes";

const initialState = {
  addImageSliderLoading: false,
  deleteImageSliderLoading: false,
  //   addImageSliderError: "",
  //   deleteImageSliderError: "",
};

interface actionObject {
  type: string;
  payload: any;
}

const imageSliderReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case ADD_IMAGE_SLIDER_REQUEST:
      return {
        ...state,
        addImageSliderLoading: true,
      };
    case ADD_IMAGE_SLIDER_SUCCESS:
      return {
        ...state,
        addImageSliderLoading: false,
      };
    case ADD_IMAGE_SLIDER_FAILURE:
      return {
        ...state,
        addImageSliderLoading: false,
      };

    case DELETE_IMAGE_SLIDER_REQUEST:
      return {
        ...state,
        deleteImageSliderLoading: true,
      };
    case DELETE_IMAGE_SLIDER_SUCCESS:
      return {
        ...state,
        deleteImageSliderLoading: false,
      };
    case DELETE_IMAGE_SLIDER_FAILURE:
      return {
        ...state,
        deleteImageSliderLoading: false,
      };

    default:
      return state;
  }
};

export { imageSliderReducer };
