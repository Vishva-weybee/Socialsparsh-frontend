import {
  GET_FRAME_WITH_PAGINATION_FAILURE,
  GET_FRAME_WITH_PAGINATION_REQUEST,
  GET_FRAME_WITH_PAGINATION_SUCCESS,
} from "../actionTypes";

const initialState = {
  loading: false,
  frames: {},
  error: "",
};

interface actionObject {
  type: string;
  payload: any;
}

const framesWithPaginationReducer = (
  state = initialState,
  action: actionObject
) => {
  switch (action.type) {
    case GET_FRAME_WITH_PAGINATION_REQUEST:
      return {
        ...state,
        loading: true,
        error: "",
      };
    case GET_FRAME_WITH_PAGINATION_SUCCESS:
      return {
        ...state,
        loading: false,
        error: "",
        frames: action.payload,
      };
    case GET_FRAME_WITH_PAGINATION_FAILURE:
      return {
        ...state,
        loading: false,
        frames: "",
        error: action.payload,
      };
    default:
      return state;
  }
};

export { framesWithPaginationReducer };
