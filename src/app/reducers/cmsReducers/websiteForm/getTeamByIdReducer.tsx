import {
  GET_TEAM_BY_FAILURE,
  GET_TEAM_BY_SUCCESS,
  GET_TEAM_BY_REQUEST,
} from "../actionTypes";

const initialState = {
  loading: false,
  teamById: "",
  error: "",
};

interface actionObject {
  type: string;
  payload: any;
}

const getTeamByIdReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case GET_TEAM_BY_REQUEST:
      return {
        ...state,
        loading: true,
        error: "",
      };
    case GET_TEAM_BY_SUCCESS:
      return {
        ...state,
        loading: false,
        teamById: action.payload,
        error: "",
      };
    case GET_TEAM_BY_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
        teamById: "",
      };

    default:
      return state;
  }
};

export { getTeamByIdReducer };
