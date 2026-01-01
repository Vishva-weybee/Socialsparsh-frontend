import {
    SAVE_CONVERSATION_END,
    SAVE_CONVERSATION_FAIL,
    SAVE_CONVERSATION_START
} from "../actionTypes"

interface initialState {
    loading: boolean
    saveConversationData: any,
    saveConversationErr: string
}

const initialState = {
    loading: false,
    saveConversationData: {},
    saveConversationErr: ""
}

export interface action {
    type: string
    payload: any
}

const botConvoReducer = (state = initialState, action: action) => {
    switch (action.type) {
        case SAVE_CONVERSATION_START:
            return {
                loading: true,
                saveConversationData: {},
                saveConversationErr: ""
            }

        case SAVE_CONVERSATION_END:
            return {
                loading: false,
                saveConversationData: action.payload,
                saveConversationErr: ""
            }

        case SAVE_CONVERSATION_FAIL:
            return {
                loading: false,
                saveConversationData: {},
                saveConversationErr: action.payload
            }

        default:
            return state
    }
}

export default botConvoReducer
