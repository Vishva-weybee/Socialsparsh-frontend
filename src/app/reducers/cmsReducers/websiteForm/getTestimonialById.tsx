import {
  GET_TESTIMONIAL_BY_ID_FAILURE,
  GET_TESTIMONIAL_BY_ID_SUCCESS,
  GET_TESTIMONIAL_BY_ID_REQUEST,
} from "../actionTypes";

const initialState = {
  loading: false,
  testimonialById: "",
  error: "",
};

interface actionObject {
  type: string;
  payload: any;
}

const getTestimonialByIdReducer = (
  state = initialState,
  action: actionObject
) => {
  switch (action.type) {
    case GET_TESTIMONIAL_BY_ID_REQUEST:
      return {
        ...state,
        loading: true,
        error: "",
      };
    case GET_TESTIMONIAL_BY_ID_SUCCESS:
      return {
        ...state,
        loading: false,
        testimonialById: action.payload.data,
        error: "",
      };
    case GET_TESTIMONIAL_BY_ID_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
        testimonialById: "",
      };

    default:
      return state;
  }
};

export { getTestimonialByIdReducer };
