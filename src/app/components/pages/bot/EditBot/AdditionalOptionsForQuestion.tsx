import React, { useEffect, useState } from "react";
import { connect, useDispatch } from "react-redux";
import { Dispatch } from "redux";
import {
  changeErrorMessageAction,
  markAsLeadQuestion,
} from "../../../../reducers/botReducers/EditFlow/actions";
import { KTSVG } from "../../../../../_metronic/helpers";
import GetFieldInvalidMessage from "./ComponentType/GetFieldInvalidMessage";

const AdditionalOptionsForQuestion = (props: any) => {
  const { targetComponent, chatButtons, botIsUpdated, customeMessageIsValid } =
    props;
  const [isLeadMessage, setIsLeadMessage] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);

  useEffect(() => {
    setIsLeadMessage(targetComponent.isLeadMessage);
    setErrorMessage(targetComponent.errorMessage);
  }, [targetComponent]);

  const dispatch = useDispatch<Dispatch>();

  const handleLeadChange = (e: any) => {
    setIsLeadMessage(e.target.checked);
    const data = {
      chatCompoId: targetComponent.frontendId,
      isLeadMessage: e.target.checked,
    };
    dispatch(markAsLeadQuestion(data));
    botIsUpdated();
  };

  const getErrorMessageFromChatComponent = (componentTypeId: number) => {
    const chatComponent = chatButtons?.find(
      (chat: any) => chat.id === componentTypeId
    );
    return chatComponent ? chatComponent.errorMessage : "Invalid Answer";
  };

  const handleErrorMessageChange = (e: any) => {
    let data = {
      chatCompoId: targetComponent.frontendId,
      errorMessage: e.target.value,
    };
    setErrorMessage(e.target.value);
    dispatch(changeErrorMessageAction(data));
    botIsUpdated();
  };

  return (
    <div className="conditionQuestion">
      <label className="custom-label d-block fs-6 fw-bold text-gray-500 mb-1">
        Additional Options
      </label>
      <div className="added-option p-3">
        <div className="lead-question form-check form-check-sm form-check-custom form-check-solid">
          <label htmlFor="lead" className="cursor-pointer">
            <input
              id="lead"
              type="checkbox"
              className="form-check-input cursor-pointer"
              checked={isLeadMessage}
              onChange={handleLeadChange}
            ></input>
            <span className="form-check-label ">Mark as Lead</span>
          </label>
        </div>
        {errorMessage !== null && (
          <div className="mt-3">
            <label className="label">Error Message:</label>
            <span data-tooltip="Message will show when user answer is not valid">
              <KTSVG
                svgClassName="mh-20px"
                path="/media/icons/duotune/general/gen045.svg"
                className="svg-icon-muted svg-icon-2hx"
              />
            </span>
            <input
              className="form-control form-control-solid mb-3 mb-lg-0 w-100 input-focus-border-line"
              type="text"
              placeholder="Enter Error Message"
              value={errorMessage}
              onChange={(e) => handleErrorMessageChange(e)}
            />
            <GetFieldInvalidMessage
              customeMessageIsValid={customeMessageIsValid}
              targetComponent={
                targetComponent?.errorMessage?.length === 0 && targetComponent
              }
            />
          </div>
        )}
      </div>
    </div>
  );
};

const mapStateToProps = (state: any) => {
  return {
    chatButtons: state.ChatComponentReducer.chatButtons,
  };
};

export default connect(mapStateToProps, null)(AdditionalOptionsForQuestion);
