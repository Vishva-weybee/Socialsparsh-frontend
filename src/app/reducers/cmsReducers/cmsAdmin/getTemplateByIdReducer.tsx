import { ADD_TEMPLATE_FAILURE, ADD_TEMPLATE_REQUEST, ADD_TEMPLATE_SUCCESS, GET_TEMPLATE_BY_ID_FAILURE, GET_TEMPLATE_BY_ID_REQUEST, GET_TEMPLATE_BY_ID_SUCCESS } from "../actionTypes";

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

const getTemplateByIdReducer = (state = initialState, action: actionObject) => {
    switch (action.type) {
        case GET_TEMPLATE_BY_ID_REQUEST:
            return {
                ...state,
                loading: true,
            };
        case GET_TEMPLATE_BY_ID_SUCCESS:
            return {
                ...state,
                loading: false,
                res: action.payload,
            };
        case GET_TEMPLATE_BY_ID_FAILURE:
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

export { getTemplateByIdReducer };
