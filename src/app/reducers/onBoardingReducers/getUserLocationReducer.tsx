import { GET_USER_LOCATION_FAILURE, GET_USER_LOCATION_REQUEST, GET_USER_LOCATION_SUCCESS } from "./actionTypes";

export interface initialStateProps {
  loading: boolean;
  userLocationList: any;
  error: any;
}

const initialState: initialStateProps = {
  loading: false,
  userLocationList: {},
  error: "",
};

interface actionObject {
  type: string;
  payload: any;
}

const getUserLocationReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case GET_USER_LOCATION_REQUEST:
      return {
        ...state, 
        loading: true,
      };
    case GET_USER_LOCATION_SUCCESS:
      return {
        ...state,
        loading: false,
        userLocationList: action.payload,
      };
    case GET_USER_LOCATION_FAILURE:
      return {
        ...state,
        loading: false,
        userLocationList: {},
        error: action.payload,
      };

    default:
      return state;
  }
};

export { getUserLocationReducer };
