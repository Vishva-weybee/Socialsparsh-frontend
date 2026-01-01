import {
  ADD_SOCIAL_POST_FAILURE,
  ADD_SOCIAL_POST_REQUEST,
  ADD_SOCIAL_POST_SUCCESS,
} from "../actionTypes";

const initialState = {
  loading: false,
  postStatus: {},
  error: "",
};

interface actionObject {
  type: string;
  payload: any;
}

const postToSocialChannelReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case ADD_SOCIAL_POST_REQUEST:
      return {
        ...state,
        loading: true,
        postStatus: {},
        error: "",
      };
    case ADD_SOCIAL_POST_SUCCESS:
      return {
        ...state,
        loading: false,
        error: "",
        postStatus: action.payload,
      };
    case ADD_SOCIAL_POST_FAILURE:
      return {
        ...state,
        loading: false,
        postStatus: {},
        error: action.payload,
      };
    default:
      return state;
  }
};

export { postToSocialChannelReducer };
