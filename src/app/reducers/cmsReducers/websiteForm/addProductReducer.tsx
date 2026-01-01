import { ADD_POST_FAILURE } from "../../socialReducers/actionTypes";
import {
  ADD_PRODUCT_FAILURE,
  ADD_PRODUCT_REQUEST,
  ADD_PRODUCT_SUCCESS,
} from "../actionTypes";

const initialState = {
  loading: false,
  addProduct: "",
  error: "",
};

interface actionObject {
  type: string;
  payload: any;
}

const addProductReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case ADD_PRODUCT_REQUEST:
      return {
        ...state,
        loading: true,
      };
    case ADD_PRODUCT_SUCCESS:
      return {
        ...state,
        loading: false,
        addProduct: action.payload,
      };
    case ADD_PRODUCT_FAILURE:
      return {
        ...state,
        loading: false,
      };
    case ADD_POST_FAILURE:
      return {
        ...state,
        loading: false,
        addProduct: [],
        error: action.payload,
      };

    default:
      return state;
  }
};

export { addProductReducer };
