import { VIEW_TAG_FAILURE, VIEW_TAG_REQUEST, VIEW_TAG_SUCCESS } from "../actionTypes";

const initialState = {
  loading: false,
  tagAllData: {},
  error: "",
};

interface actionObject {
  type: string;
  payload: any;
}

const tagListReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case VIEW_TAG_REQUEST:
      return {
        ...state,
        loading: true,
        tagAllData: {},
        error: "",
      };
    case VIEW_TAG_SUCCESS:
      return {
        ...state,
        loading: false,
        error: "",
        tagAllData: action.payload,
      };
    case VIEW_TAG_FAILURE:
      return {
        ...state,
        loading: false,
        tagAllData: {},
        error: action.payload,
      };
    default:
      return state;
  }
};

export { tagListReducer };
