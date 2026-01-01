import {
  GET_SUBSCRIBERS_FAILURE,
  GET_SUBSCRIBERS_REQUEST,
  GET_SUBSCRIBERS_SUCCESS,
} from "../cmsReducers/actionTypes";

interface initialState {
  loading: boolean;
  plans: any;
  error: string;
}

const initialState: initialState = {
  loading: false,
  plans: {},
  error: "",
};

export interface action {
  type: string;
  payload: any;
}

const subscriptionPlanReducer = (state = initialState, action: action) => {
  switch (action.type) {
    case GET_SUBSCRIBERS_REQUEST:
      return {
        loading: true,
      };
    case GET_SUBSCRIBERS_SUCCESS:
      return {
        ...state,
        loading: false,
        plans: action.payload,
        error: "",
      };
    case GET_SUBSCRIBERS_FAILURE:
      return {
        ...state,
        loading: false,
        plans: {},
        error: action.payload,
      };
    default:
      return state;
  }
};

export default subscriptionPlanReducer;
