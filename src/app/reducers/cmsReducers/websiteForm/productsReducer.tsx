import {
  PRODUCT_REQUEST,
  PRODUCT_SUCCESS,
  PRODUCT_FAILURE,
  SINGLE_PRODUCT_REQUEST,
  SINGLE_PRODUCT_SUCCESS,
  SINGLE_PRODUCT_FAILURE,
  EDIT_PRODUCT_REQUEST,
  EDIT_PRODUCT_SUCCESS,
  EDIT_PRODUCT_FAILURE,
  DELETE_PRODUCT_REQUEST,
  DELETE_PRODUCT_SUCCESS,
  DELETE_PRODUCT_FAILURE,
} from "../actionTypes";

export interface initialStateProps {
  sPLoading: boolean;
  loading: boolean;
  productsByCatagory: any;
  sigleProduct: any;
  categoryId: any;
  error: any;
  serror: any;
  deleteError: string;
}

const initialState: initialStateProps = {
  sPLoading: false,
  loading: false,
  productsByCatagory: [],
  sigleProduct: {},
  categoryId: "",
  error: "",
  serror: "",
  deleteError: "",
};

interface actionObject {
  type: string;
  payload: any;
}

const ProductReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case PRODUCT_REQUEST:
      return {
        ...state,
        loading: true,
      };
    case PRODUCT_SUCCESS:
      return {
        ...state,
        loading: false,
        productsByCatagory: action.payload.result.data.data.records,
        categoryId: action.payload.categoryId,
        error: false,
      };
    case PRODUCT_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    case EDIT_PRODUCT_REQUEST:
      return {
        ...state,
        loading: true,
        productsByCatagory: action.payload,
      };

    case EDIT_PRODUCT_SUCCESS:
      return {
        ...state,
        loading: false,
        productsByCatagory: action.payload.data,
      };

    case EDIT_PRODUCT_FAILURE:
      return {
        ...state,
        loading: false,
        productsByCatagory: [],
        error: action.payload,
      };
    case DELETE_PRODUCT_REQUEST:
      return {
        ...state,
        loading: false,
        deleteError: "",
      };
    case DELETE_PRODUCT_SUCCESS:
      return {
        ...state,
        loading: false,
        deleteError: "",
      };
    case DELETE_PRODUCT_FAILURE:
      return {
        ...state,
        loading: false,
        deleteError: action.payload,
      };

    case SINGLE_PRODUCT_REQUEST:
      return {
        ...state,
        sPLoading: true,
      };
    case SINGLE_PRODUCT_SUCCESS:
      // let object = state.productsByCatagory?.find((p: any, index: any) => p.id == action.payload)
      return {
        ...state,
        sPLoading: false,
        sigleProduct: state.productsByCatagory?.find(
          (p: any, index: any) => p.id == action.payload
        ),
        // sigleProduct: object,
      };
    case SINGLE_PRODUCT_FAILURE:
      return {
        ...state,
        sPLoading: false,
        sigleProduct: {},
        serror: action.payload,
      };

    default:
      return state;
  }
};

export { ProductReducer };
