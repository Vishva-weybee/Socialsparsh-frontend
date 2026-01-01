import {
  GET_GALLERY_REQUEST,
  GET_GALLERY_SUCCESS,
  GET_GALLERY_FAILURE,
} from "../actionTypes";

const initialState = {
  loading: false,
  galleryItems: "",
  error: "",
};

interface actionObject {
  type: string;
  payload: any;
}

const getGalleryItemsReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case GET_GALLERY_REQUEST:
      return {
        ...state,
        loading: true,
        error: "",
      };
    case GET_GALLERY_SUCCESS:
      return {
        ...state,
        loading: false,
        galleryItems: action.payload,
        error: "",
      };
    case GET_GALLERY_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
        galleryItems: "",
      };

    default:
      return state;
  }
};

export { getGalleryItemsReducer };
