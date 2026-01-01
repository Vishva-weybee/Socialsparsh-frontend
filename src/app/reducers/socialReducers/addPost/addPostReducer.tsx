import { ADD_POST_FAILURE, ADD_POST_REQUEST, ADD_POST_SUCCESS } from "../actionTypes";

export interface initialState {
  loading: boolean;
  addPostData: any;
  error: any;
}

const initialState: initialState = {
  loading: false,
  addPostData: [],
  error: "",
};

export interface action {
  type: string;
  payload: any;
}

export const addPostReducer = (state = initialState, action: action) => {
  switch (action.type) {
    case ADD_POST_REQUEST:
      return {
        loading: true,
        addPostData: [],
        error: "",
      };

    case ADD_POST_SUCCESS:
      return {
        ...state,
        loading: false,
        addPostData: action.payload,
        error: "",
      };

    case ADD_POST_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
        addPostData: [],
      };

    default:
      return state;
  }
};
