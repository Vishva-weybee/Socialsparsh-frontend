import { useEffect, useRef } from "react";
import GetFieldInvalidMessage from "./GetFieldInvalidMessage";
import { connect } from "react-redux";
import {
  editChatMessage,
  setTheInputValue,
} from "../../../../../reducers/botReducers/EditFlow/actions";

const Question = (props: any) => {
  const {
    targetComponent,
    setIsValueChanged,
    setPlaceholdersAction,
    editMessageAction,
    inputValue,
    customeMessageIsValid,
    compoId,
    setCustomeMessageIsValid,
    botIsUpdated,
  } = props;

  const messageRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (messageRef && messageRef.current) {
      auto_height(messageRef.current);
    }
  }, [targetComponent]);

  const handleChangeSubmit = (e: any, changedValue: any) => {
    const inputValue =
      e.target.value.trim().length > 0 ? e.target.value : e.target.value.trim();
    if (inputValue.length === 0) {
      setCustomeMessageIsValid({
        componentTypeId: targetComponent.componentTypeId,
        frontendId: targetComponent.frontendId,
        isValid: false,
        message: "Enter Message",
      });
    } else {
      setCustomeMessageIsValid(undefined);
    }
    setIsValueChanged(true);
    setPlaceholdersAction(inputValue);
    editMessageAction(compoId, inputValue, "question");
    botIsUpdated();
  };

  function auto_height(elem: any) {
    /* javascript */
    elem.style.height = "1px";
    elem.style.height = elem.scrollHeight + "px";
  }

  return (
    <>
      <div>
        <label className="custom-label d-block fs-6 fw-bold text-gray-500">
          Message
        </label>
        <textarea
          ref={messageRef}
          className="form-control resize-none form-control-lg overflow-hidden  mb-3 mb-lg-0 w-100 input-focus-border-line"
          rows={1}
          name="text"
          id="text"
          onInput={(e: any) => {
            auto_height(e.target);
          }}
          value={targetComponent?.question}
          onChange={(e) => handleChangeSubmit(e, inputValue)}
          onKeyDown={(e) => handleChangeSubmit(e, inputValue)}
        />
      </div>
      <GetFieldInvalidMessage
        customeMessageIsValid={customeMessageIsValid}
        targetComponent={
          targetComponent?.question.length === 0 && targetComponent
        }
      />
    </>
  );
};

const mapStateToProps = (state: any) => {
  return {
    inputValue: state.chatFlowReducer.inputValue,
  };
};

const mapDispatchToProps = (dispatch: any) => {
  return {
    setPlaceholdersAction: (input_value: any) =>
      dispatch(setTheInputValue(input_value)),
    editMessageAction: (
      compoId: any,
      message: string,
      editableProperty: string
    ) => dispatch(editChatMessage(compoId, message, editableProperty)),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(Question);
