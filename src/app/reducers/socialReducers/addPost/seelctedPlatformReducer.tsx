const initialState = {
  formValues: null,
};

interface actionObject {
  type: string;
  payload: any;
}

const selectedPlatformReducer = (state = initialState, action: actionObject) => {
  switch (action.type) {
    case "STORE_FORM_VALUES":
      return {
        ...state,
        formValues: action.payload,
      };
    default:
      return state;
  }
};

export { selectedPlatformReducer };
