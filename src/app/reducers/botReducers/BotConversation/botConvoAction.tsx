import { showToastMessageFailure } from "../../../helpers/helperFunction"
import { SAVE_CONVERSATION_END, SAVE_CONVERSATION_FAIL, SAVE_CONVERSATION_START } from "../actionTypes"
import { SaveConversation } from "./botConvoService"

export const saveTheUserConversation = (data: any) => {

    const saveStart = () => { return { type: SAVE_CONVERSATION_START } }
    const saveEnd = (data: any) => { return { type: SAVE_CONVERSATION_END, payload: data } }
    const saveFail = (err: any) => { return { type: SAVE_CONVERSATION_FAIL, payload: err } }

    return (dispatch: any) => {
        dispatch(saveStart());
        SaveConversation(data).then(
            (result: any) => {
                dispatch(saveEnd(result))
            },
            (err: any) => {
                showToastMessageFailure();
                dispatch(saveFail(err.message))
            }
        )
    }
}
