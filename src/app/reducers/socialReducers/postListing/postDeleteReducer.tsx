import {
  DELETE_POST_FAILURE,
  DELETE_POST_REQUEST,
  DELETE_POST_SUCCESS,
} from "../actionTypes";

const initialState = {
  loading: false,
  postListDetails: [],
  error: "",
};

interface actionObject {
  type: string;
  payload: any;
}

const postDeleteReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case DELETE_POST_REQUEST:
      return {
        ...state,
        loading: true,
        error: "",
      };
    case DELETE_POST_SUCCESS:
      return {
        ...state,
        loading: false,
        error: "",
      };
    case DELETE_POST_FAILURE:
      return {
        ...state,
        loading: false,
      };
    default:
      return state;
  }
};

export { postDeleteReducer };
