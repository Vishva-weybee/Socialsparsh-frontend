import { UPDATE_TAG_STATUS_FAILURE, UPDATE_TAG_STATUS_SUCCESS, UPDATE_TAG_STATUS_REQUEST } from "../actionTypes";

const initialState = {
  loading: false,
  updateTagStatus: {},
  error: "",
};

interface actionObject {
  type: string;
  payload: any;
}

const updateTagStatusReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case UPDATE_TAG_STATUS_REQUEST:
      return {
        ...state,
        loading: true,
        updateTagStatus: {},
        error: "",
      };
    case UPDATE_TAG_STATUS_SUCCESS:
      return {
        ...state,
        loading: false,
        error: "",
        updateTagStatus: action.payload,
      };
    case UPDATE_TAG_STATUS_FAILURE:
      return {
        ...state,
        loading: false,
        updateTagStatus: {},
        error: action.payload,
      };
    default:
      return state;
  }
};

export { updateTagStatusReducer };
