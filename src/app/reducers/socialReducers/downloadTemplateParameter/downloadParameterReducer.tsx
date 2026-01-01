import { DOWNLOAD_PARAMETER } from "../actionTypes";

interface initialState {
  downloadParameter: any[];
}

const initialState: initialState = {
  downloadParameter: [],
};

interface actionObject {
  type: string;
  payload: any;
}

const downloadParameterReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case DOWNLOAD_PARAMETER:
      let available = false;
      const downloadParameterArray = state.downloadParameter.map((fontItem: any) => {
        if (fontItem.templateId === action.payload.templateId) {
          available = true;
          return {
            templateId: action.payload.templateId,
            key: action.payload.fieldId,
            value: action.payload.fontSize,
          };
        }
        return fontItem;
      });

      const data = available
        ? downloadParameterArray
        : [...downloadParameterArray, { templateId: action.payload.templateId, key: action.payload.fieldId, value: action.payload.fontSize }];
      return { ...state, downloadParameter: data };

    default:
      return state;
  }
};

export { downloadParameterReducer };
