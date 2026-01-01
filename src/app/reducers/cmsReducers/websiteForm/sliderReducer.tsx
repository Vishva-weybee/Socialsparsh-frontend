import {
  ADD_SLIDER_FAILURE,
  ADD_SLIDER_SUCCESS,
  ADD_SLIDER_REQUEST,
  DELETE_SLIDER_FAILURE,
  DELETE_SLIDER_SUCCESS,
  DELETE_SLIDER_REQUEST,
} from "../actionTypes";

const initialState = {
  addSliderLoading: false,
  deleteSliderLoading: false,
  //   addSliderError: "",
  //   deleteSliderError: "",
};

interface actionObject {
  type: string;
  payload: any;
}

const sliderReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case ADD_SLIDER_REQUEST:
      return {
        ...state,
        addSliderLoading: true,
      };
    case ADD_SLIDER_SUCCESS:
      return {
        ...state,
        addSliderLoading: false,
      };
    case ADD_SLIDER_FAILURE:
      return {
        ...state,
        addSliderLoading: false,
      };

    case DELETE_SLIDER_REQUEST:
      return {
        ...state,
        deleteSliderLoading: true,
      };
    case DELETE_SLIDER_SUCCESS:
      return {
        ...state,
        deleteSliderLoading: false,
      };
    case DELETE_SLIDER_FAILURE:
      return {
        ...state,
        deleteSliderLoading: false,
      };

    default:
      return state;
  }
};

export { sliderReducer };
