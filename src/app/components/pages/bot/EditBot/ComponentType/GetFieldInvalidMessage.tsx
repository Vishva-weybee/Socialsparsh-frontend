const GetFieldInvalidMessage = (props: any) => {
  const { targetComponent, customeMessageIsValid } = props;

  const notValid =
    customeMessageIsValid &&
    customeMessageIsValid.componentTypeId ===
      targetComponent?.componentTypeId &&
    customeMessageIsValid.frontendId === targetComponent?.frontendId;

  if (notValid) {
    return (
      <div className="fv-plugins-message-container">
        <span className="fv-help-block">{customeMessageIsValid.message}</span>
      </div>
    );
  } else {
    return <></>;
  }
};

export default GetFieldInvalidMessage;
