import {
  ADD_BUSINESS_CAT_REQUEST,
  ADD_BUSINESS_CAT_SUCCESS,
  ADD_BUSINESS_CAT_FAILURE,
} from "../cmsReducers/actionTypes";

export interface initialStateProps {
  loading: boolean;
  res: any;
  error: any;
}

const initialState: initialStateProps = {
  loading: false,
  res: "",
  error: "",
};

interface actionObject {
  type: string;
  payload: any;
}

const addBusinessCatReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case ADD_BUSINESS_CAT_REQUEST:
      return {
        ...state,
        loading: true,
      };
    case ADD_BUSINESS_CAT_SUCCESS:
      return {
        ...state,
        loading: false,
        res: action.payload,
      };
    case ADD_BUSINESS_CAT_FAILURE:
      return {
        ...state,
        loading: false,
        res: [],
        error: action.payload,
      };

    default:
      return state;
  }
};

export { addBusinessCatReducer };
