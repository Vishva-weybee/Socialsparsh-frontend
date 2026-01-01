import {
  GET_GALLERY_BY_ID_FAILURE,
  GET_GALLERY_BY_ID_SUCCESS,
  GET_GALLERY_BY_ID_REQUEST,
} from "../actionTypes";

const initialState = {
  loading: false,
  galleryById: "",
  error: "",
};

interface actionObject {
  type: string;
  payload: any;
}

const getGalleryByIdReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case GET_GALLERY_BY_ID_REQUEST:
      return {
        ...state,
        loading: true,
        error: "",
      };
    case GET_GALLERY_BY_ID_SUCCESS:
      return {
        ...state,
        loading: false,
        galleryById: action.payload,
        error: "",
      };
    case GET_GALLERY_BY_ID_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
        galleryById: "",
      };

    default:
      return state;
  }
};

export { getGalleryByIdReducer };
