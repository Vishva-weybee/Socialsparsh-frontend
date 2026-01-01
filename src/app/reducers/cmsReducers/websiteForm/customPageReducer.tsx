import {
  ADD_CUSTOM_FAILURE,
  ADD_CUSTOM_SUCCESS,
  ADD_CUSTOM_REQUEST,
  DELETE_CUSTOM_FAILURE,
  DELETE_CUSTOM_SUCCESS,
  DELETE_CUSTOM_REQUEST,
} from "../actionTypes";

const initialState = {
  addCustomLoading: false,
  deleteCustomLoading: false,
  //   addCustomError: "",
  //   deleteCustomError: "",
};

interface actionObject {
  type: string;
  payload: any;
}

const customPageReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case ADD_CUSTOM_REQUEST:
      return {
        ...state,
        addCustomLoading: true,
      };
    case ADD_CUSTOM_SUCCESS:
      return {
        ...state,
        addCustomLoading: false,
      };
    case ADD_CUSTOM_FAILURE:
      return {
        ...state,
        addCustomLoading: false,
      };

    case DELETE_CUSTOM_REQUEST:
      return {
        ...state,
        deleteCustomLoading: true,
      };
    case DELETE_CUSTOM_SUCCESS:
      return {
        ...state,
        deleteCustomLoading: false,
      };
    case DELETE_CUSTOM_FAILURE:
      return {
        ...state,
        deleteCustomLoading: false,
      };

    default:
      return state;
  }
};

export { customPageReducer };
