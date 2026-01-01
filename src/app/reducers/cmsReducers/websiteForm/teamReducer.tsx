import { ADD_TEAM_FAILURE, ADD_TEAM_SUCCESS, ADD_TEAM_REQUEST, DELETE_TEAM_FAILURE, DELETE_TEAM_SUCCESS, DELETE_TEAM_REQUEST } from "../actionTypes";

const initialState = {
  addTeamLoading: false,
  deleteTeamLoading: false,
};

interface actionObject {
  type: string;
  payload: any;
}

const teamReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case ADD_TEAM_REQUEST:
      return {
        ...state,
        addTeamLoading: true,
      };
    case ADD_TEAM_SUCCESS:
      return {
        ...state,
        addTeamLoading: false,
      };
    case ADD_TEAM_FAILURE:
      return {
        ...state,
        addTeamLoading: false,
      };

    case DELETE_TEAM_REQUEST:
      return {
        ...state,
        deleteTeamLoading: true,
      };
    case DELETE_TEAM_SUCCESS:
      return {
        ...state,
        deleteTeamLoading: false,
      };
    case DELETE_TEAM_FAILURE:
      return {
        ...state,
        deleteTeamLoading: false,
      };

    default:
      return state;
  }
};

export { teamReducer };
