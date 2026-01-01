import { GET_YOUR_DOMAIN_FAILURE, GET_YOUR_DOMAIN_REQUEST, GET_YOUR_DOMAIN_SUCCESS } from "../actionTypes";

export interface initialStateProps {
    loading: boolean;
    domainDetails: any;
    error: any;
}

// Load cached domain details from localStorage if available
const getCachedDomainDetails = () => {
    try {
        const cached = localStorage.getItem('domainDetails');
        return cached ? JSON.parse(cached) : "";
    } catch {
        return "";
    }
};

const initialState: initialStateProps = {
    loading: false,
    domainDetails: getCachedDomainDetails(),
    error: "",
};

interface actionObject {
    type: string;
    payload: any;
}

const getYourDomainReducer = (state = initialState, action: actionObject) => {
    switch (action.type) {
        case GET_YOUR_DOMAIN_REQUEST:
            return {
                ...state,
                loading: true,
            };
        case GET_YOUR_DOMAIN_SUCCESS:
            return {
                ...state,
                loading: false,
                domainDetails: action.payload,
            };
        case GET_YOUR_DOMAIN_FAILURE:
            return {
                ...state,
                loading: false,
                domainDetails: {},
                error: action.payload,
            };

        default:
            return state;
    }
};

export { getYourDomainReducer };
