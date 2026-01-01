import { UPDATE_TEMPLATE_BY_ID_FAILURE, UPDATE_TEMPLATE_BY_ID_REQUEST, UPDATE_TEMPLATE_BY_ID_SUCCESS } from "../actionTypes";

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

const updateTemplateReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case UPDATE_TEMPLATE_BY_ID_REQUEST:
      return {
        ...state,
        loading: true,
      };
    case UPDATE_TEMPLATE_BY_ID_SUCCESS:
      return {
        ...state,
        loading: false,
        res: action.payload,
      };
    case UPDATE_TEMPLATE_BY_ID_FAILURE:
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

export { updateTemplateReducer };
