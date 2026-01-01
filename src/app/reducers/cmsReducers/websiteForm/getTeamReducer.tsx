import {
  GET_TEAM_REQUEST,
  GET_TEAM_SUCCESS,
  GET_TEAM_FAILURE,
} from "../actionTypes";

const initialState = {
  loading: false,
  team: "",
  error: "",
};

interface actionObject {
  type: string;
  payload: any;
}

const getTeamReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case GET_TEAM_REQUEST:
      return {
        ...state,
        loading: true,
        error: "",
      };
    case GET_TEAM_SUCCESS:
      return {
        ...state,
        loading: false,
        team: action.payload,
        error: "",
      };
    case GET_TEAM_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
        team: "",
      };

    default:
      return state;
  }
};

export { getTeamReducer };
