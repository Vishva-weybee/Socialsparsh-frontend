import { ADD_LOCATION_FAILURE, ADD_LOCATION_REQUEST, ADD_LOCATION_SUCCESS } from "./actionTypes";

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

const addLocationReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case ADD_LOCATION_REQUEST:
      return {
        ...state,
        loading: true,
      };
    case ADD_LOCATION_SUCCESS:
      return {
        ...state,
        loading: false,
        res: action.payload,
      };
    case ADD_LOCATION_FAILURE:
      return {
        ...state,
        loading: false,
        res: {},
        error: action.payload,
      };

    default:
      return state;
  }
};

export { addLocationReducer };
