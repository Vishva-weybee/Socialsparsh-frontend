import {
  ADD_GALLERY_FAILURE,
  ADD_GALLERY_SUCCESS,
  ADD_GALLERY_REQUEST,
  DELETE_GALLERY_FAILURE,
  DELETE_GALLERY_SUCCESS,
  DELETE_GALLERY_REQUEST,
} from "../actionTypes";

const initialState = {
  addGalleryLoading: false,
  deleteGalleryLoading: false,
  //   addGalleryError: "",
  //   deleteGalleryError: "",
};

interface actionObject {
  type: string;
  payload: any;
}

const galleryReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case ADD_GALLERY_REQUEST:
      return {
        ...state,
        addGalleryLoading: true,
      };
    case ADD_GALLERY_SUCCESS:
      return {
        ...state,
        addGalleryLoading: false,
      };
    case ADD_GALLERY_FAILURE:
      return {
        ...state,
        addGalleryLoading: false,
      };

    case DELETE_GALLERY_REQUEST:
      return {
        ...state,
        deleteGalleryLoading: true,
      };
    case DELETE_GALLERY_SUCCESS:
      return {
        ...state,
        deleteGalleryLoading: false,
      };
    case DELETE_GALLERY_FAILURE:
      return {
        ...state,
        deleteGalleryLoading: false,
      };

    default:
      return state;
  }
};

export { galleryReducer };
