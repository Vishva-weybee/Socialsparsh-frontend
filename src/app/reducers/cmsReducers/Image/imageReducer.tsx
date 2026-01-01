import { SAVE_IMAGE_REQUEST, SAVE_IMAGE_SUCCESS, SAVE_IMAGE_FAILURE } from "../actionTypes";

const initialState = {
  loading: false,
  data: "",
  error: "",
};

interface actionObject {
  type: string;
  payload: any;
}

const saveImageReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case SAVE_IMAGE_REQUEST:
      return {
        ...state,
        loading: true,
      };
    case SAVE_IMAGE_SUCCESS:
      return {
        ...state,
        loading: false,
        data: action.payload,
        error: "",
      };
    case SAVE_IMAGE_FAILURE:
      return {
        ...state,
        loading: false,
        error: "",
        data: "",
      };

    default:
      return state;
  }
};

export { saveImageReducer };
