import {
    CREATE_NEW_BOT_FAILURE,
    CREATE_NEW_BOT_REQUEST,
    CREATE_NEW_BOT_SUCCESS,
} from "../actionTypes"

interface initialState {
    loading: boolean
    idOfNewBot: number | null
    newBotData: any
    error: string
}

const initialState = {
    loading: false,
    idOfNewBot: null,
    error: "",
    newBotData: {},
}

export interface action {
    type: string
    payload: any
}

const newBotReducer = (state = initialState, action: action) => {
    switch (action.type) {
        case CREATE_NEW_BOT_REQUEST:
            return {
                ...state,
                loading: true,
                newBotData: {},
                error: "",
            }

        case CREATE_NEW_BOT_SUCCESS:
            return {
                ...state,
                loading: false,
                idOfNewBot: action.payload.data.records,
                newBotData: action.payload,
                error: ""
            }

        case CREATE_NEW_BOT_FAILURE:
            return {
                ...state,
                loading: false,
                idOfNewBot: null,
                newBotData: {},
                error: action.payload
            }

        default:
            return state
    }
}

export default newBotReducer
