import {
  ADD_TESTIMONIAL_FAILURE,
  ADD_TESTIMONIAL_SUCCESS,
  ADD_TESTIMONIAL_REQUEST,
  DELETE_TESTIMONIAL_FAILURE,
  DELETE_TESTIMONIAL_SUCCESS,
  DELETE_TESTIMONIAL_REQUEST,
} from "../actionTypes";

const initialState = {
  addTestimonialLoading: false,
  deleteTestimonialLoading: false,
  //   addTestimonialError: "",
  //   deleteTestimonialError: "",
};

interface actionObject {
  type: string;
  payload: any;
}

const testimonialReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case ADD_TESTIMONIAL_REQUEST:
      return {
        ...state,
        addTestimonialLoading: true,
      };
    case ADD_TESTIMONIAL_SUCCESS:
      return {
        ...state,
        addTestimonialLoading: false,
      };
    case ADD_TESTIMONIAL_FAILURE:
      return {
        ...state,
        addTestimonialLoading: false,
      };

    case DELETE_TESTIMONIAL_REQUEST:
      return {
        ...state,
        deleteTestimonialLoading: true,
      };
    case DELETE_TESTIMONIAL_SUCCESS:
      return {
        ...state,
        deleteTestimonialLoading: false,
      };
    case DELETE_TESTIMONIAL_FAILURE:
      return {
        ...state,
        deleteTestimonialLoading: false,
      };

    default:
      return state;
  }
};

export { testimonialReducer };
