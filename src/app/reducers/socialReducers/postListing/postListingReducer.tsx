import {
  GET_POST_LIST_FAILURE,
  GET_POST_LIST_REQUEST,
  GET_POST_LIST_SUCCESS,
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

const postListReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case GET_POST_LIST_REQUEST:
      return {
        ...state,
        loading: true,
        postListDetails: [],
        error: "",
      };
    case GET_POST_LIST_SUCCESS:
      return {
        ...state,
        loading: false,
        error: "",
        postListDetails: action.payload,
      };
    case GET_POST_LIST_FAILURE:
      return {
        ...state,
        loading: false,
        postListDetails: [],
        error: action.payload,
      };
    default:
      return state;
  }
};

export { postListReducer };
