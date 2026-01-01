import { GET_LOCATION_FAILURE, GET_LOCATION_REQUEST, GET_LOCATION_SUCCESS } from "./actionTypes";

export interface initialStateProps {
  loading: boolean;
  res: any;
  error: any;
}

const initialState: initialStateProps = {
  loading: false,
  res: {},
  error: "",
};

interface actionObject {
  type: string;
  payload: any;
}

const getLocationReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case GET_LOCATION_REQUEST:
      return {
        ...state,
        loading: true,
      };
    case GET_LOCATION_SUCCESS:
      return {
        ...state,
        loading: false,
        res: action.payload,
      };
    case GET_LOCATION_FAILURE:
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

export { getLocationReducer };
