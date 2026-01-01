import {
  ASSIGN_FRAME_REQUEST,
  ASSIGN_FRAME_SUCEESS,
  ASSIGN_FRAME_FAILURE,
} from "../actionTypes";

const initialState = {
  loading: false,
  data: {},
  error: "",
};

interface actionObject {
  type: string;
  payload: any;
}

const assignFrameReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case ASSIGN_FRAME_REQUEST:
      return {
        ...state,
        loading: true,
      };
    case ASSIGN_FRAME_SUCEESS:
      return {
        ...state,
        loading: false,
        error: "",
        data: action.payload,
      };
    case ASSIGN_FRAME_FAILURE:
      return {
        ...state,
        loading: false,
        data: {},
        error: action.payload,
      };
    default:
      return state;
  }
};

export { assignFrameReducer };
