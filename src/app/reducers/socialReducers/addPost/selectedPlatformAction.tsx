export const storeFormValues = (formValues: any) => {
  return {
    type: "STORE_FORM_VALUES",
    payload: formValues,
  };
};
