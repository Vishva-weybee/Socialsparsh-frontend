import { UPLOAD_IMAGE_FILE_FAILURE, UPLOAD_IMAGE_FILE_REQUEST, UPLOAD_IMAGE_FILE_SUCCESS } from "../actionTypes";

export interface initialState {
  loading: boolean;
  imagesave: any;
  error: any;
}

const initialState = {
  messages: [],
  loading: false,
};

const uploadFileImageReducer = (state = initialState, action: any) => {
  switch (action.type) {
    case UPLOAD_IMAGE_FILE_REQUEST:
      return {
        ...state,
        loading: true,
      };

    case UPLOAD_IMAGE_FILE_SUCCESS:
      return {
        loading: false,
        imagesave: action.payload,
        error: null,
      };

    case UPLOAD_IMAGE_FILE_FAILURE:
      return {
        loading: false,
        imagesave: null,
        error: action.payload,
      };

    default:
      return state;
  }
};

export default uploadFileImageReducer;
