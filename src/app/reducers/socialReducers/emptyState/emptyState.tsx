export const emptyState = (type: any, message: any) => {
  return {
    type: type,
    payload: message,
  };
};
