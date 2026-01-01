import {
  GET_TESTIMONIALS_REQUEST,
  GET_TESTIMONIALS_SUCCESS,
  GET_TESTIMONIALS_FAILURE,
} from "../actionTypes";

const initialState = {
  loading: false,
  testimonials: "",
  error: "",
};

interface actionObject {
  type: string;
  payload: any;
}

const getTestimonialsReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case GET_TESTIMONIALS_REQUEST:
      return {
        ...state,
        loading: true,
        error: "",
      };
    case GET_TESTIMONIALS_SUCCESS:
      return {
        ...state,
        loading: false,
        testimonials: action.payload.data,
        error: "",
      };
    case GET_TESTIMONIALS_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
        testimonials: "",
      };

    default:
      return state;
  }
};

export { getTestimonialsReducer };
