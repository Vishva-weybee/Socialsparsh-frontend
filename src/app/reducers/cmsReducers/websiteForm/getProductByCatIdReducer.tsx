import {
  GET_GALLERY_REQUEST,
  GET_GALLERY_SUCCESS,
  GET_GALLERY_FAILURE,
  GET_PRODUCT_BY_CAT_ID_FAILURE,
  GET_PRODUCT_BY_CAT_ID_SUCCESS,
  GET_PRODUCT_BY_CAT_ID_REQUEST,
} from "../actionTypes";

const initialState = {
  loading: false,
  proByCatId: "",
  error: "",
};

interface actionObject {
  type: string;
  payload: any;
}

const getProductByCatIdReducer = (
  state = initialState,
  action: actionObject
) => {
  switch (action.type) {
    case GET_PRODUCT_BY_CAT_ID_REQUEST:
      return {
        ...state,
        loading: true,
        error: "",
      };
    case GET_PRODUCT_BY_CAT_ID_SUCCESS:
      return {
        ...state,
        loading: false,
        proByCatId: action.payload,
        error: "",
      };
    case GET_PRODUCT_BY_CAT_ID_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
        proByCatId: "",
      };

    default:
      return state;
  }
};

export { getProductByCatIdReducer };
