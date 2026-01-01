import { GET_PLATFORMS_FAILURE, GET_PLATFORMS_REQUEST, GET_PLATFORMS_SUCCESS } from "../actionTypes";

export interface initialState {
  loading: boolean;
  linkedPlatforms: any;
  error: any;
}

const initialState: initialState = {
  loading: false,
  linkedPlatforms: [],
  error: "",
};

export interface action {
  type: string;
  payload: any;
}

export const getPlatformsReducer = (state = initialState, action: action) => {
  switch (action.type) {
    case GET_PLATFORMS_REQUEST:
      return {
        loading: true,
        linkedPlatforms: [],
      };

    case GET_PLATFORMS_SUCCESS:
      return {
        ...state,
        loading: false,
        linkedPlatforms: action.payload,
      };

    case GET_PLATFORMS_FAILURE:
      return {
        loading: false,
        linkedPlatforms: [],
        error: action.payload,
      };

    default:
      return state;
  }
};
