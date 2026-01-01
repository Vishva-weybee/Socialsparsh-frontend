import { DELETE_IMAGE_FILE_FAILURE, DELETE_IMAGE_FILE_REQUEST, DELETE_IMAGE_FILE_SUCCESS } from "../actionTypes";

export interface initialState {
  loading: boolean;
  imagesave: any;
  error: any;
}

const initialState = {
  messages: [],
  loading: false,
};

const deleteFileImageReducer = (state = initialState, action: any) => {
  switch (action.type) {
    case DELETE_IMAGE_FILE_REQUEST:
      return {
        ...state,
        loading: true,
      };

    case DELETE_IMAGE_FILE_SUCCESS:
      return {
        loading: false,
        imagesave: action.payload,
        error: null,
      };

    case DELETE_IMAGE_FILE_FAILURE:
      return {
        loading: false,
        imagesave: null,
        error: action.payload,
      };

    default:
      return state;
  }
};

export default deleteFileImageReducer;
