import { UPDATE_TAG_FAILURE, UPDATE_TAG_REQUEST, UPDATE_TAG_SUCCESS } from "../actionTypes";

const initialState = {
  loading: false,
  updateTag: {},
  error: "",
};

interface actionObject {
  type: string;
  payload: any;
}

const updateTagReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case UPDATE_TAG_REQUEST:
      return {
        ...state,
        loading: true,
        updateTag: {},
        error: "",
      };
    case UPDATE_TAG_SUCCESS:
      return {
        ...state,
        loading: false,
        error: "",
        updateTag: action.payload,
      };
    case UPDATE_TAG_FAILURE:
      return {
        ...state,
        loading: false,
        updateTag: {},
        error: action.payload,
      };
    default:
      return state;
  }
};

export { updateTagReducer };
