import { ADD_TEMPLATE_FAILURE, ADD_TEMPLATE_REQUEST, ADD_TEMPLATE_SUCCESS } from "../actionTypes";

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

const addTemplateReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case ADD_TEMPLATE_REQUEST:
      return {
        ...state,
        loading: true,
      };
    case ADD_TEMPLATE_SUCCESS:
      return {
        ...state,
        loading: false,
        res: action.payload,
      };
    case ADD_TEMPLATE_FAILURE:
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

export { addTemplateReducer };
