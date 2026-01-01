import React, { useMemo, useState, useEffect } from "react";
import Options from "../Options";
import GetFieldInvalidMessage from "./GetFieldInvalidMessage";
import { connect, useDispatch } from "react-redux";
import {
  addOptions,
  editChatMessage,
  setTheInputValue,
} from "../../../../../reducers/botReducers/EditFlow/actions";
import { Dispatch } from "redux";

interface optioInterface {
  optionvalue: string;
  optiontarget: string;
}
const SingleChoiceComponent = (props: any) => {
  const {
    targetComponent,
    customeMessageIsValid,
    setIsValueChanged,
    chatFlow,
    setCustomeMessageIsValid,
    botIsUpdated,
  } = props;

  const dispatch: Dispatch<any> = useDispatch();

  const [options, setOptions] = useState([] as any);
  const [optionInputValue, setOptionInputValue] = useState<optioInterface>({
    optionvalue: `Option ${options.length + 1}`,
    optiontarget: "0",
  });

  const compoId = useMemo(() => targetComponent?.frontendId, [targetComponent]);

  const notValid = useMemo(
    () =>
      customeMessageIsValid &&
      customeMessageIsValid.componentTypeId ===
        targetComponent.componentTypeId &&
      !customeMessageIsValid.isValid,
    [customeMessageIsValid]
  );

  const handleAddOption = (data: any) => {
    dispatch(addOptions(compoId, data));
    botIsUpdated();
    if (targetComponent?.question.length > 0 && notValid) {
      setCustomeMessageIsValid(undefined);
    }
  };

  return (
    <div className="d-flex flex-column gap-3">
      {targetComponent?.options.length ? (
        <div className="added-option">
          {targetComponent?.options.map((option: any, index: any) => {
            const inavlidMessage =
              notValid &&
              customeMessageIsValid.invalidOptionArray?.find(
                (opt: any) =>
                  opt.opt_id == (option.id ? option.id : option.optionNo)
              )?.message;
            return (
              <div key={index} className="mb-5">
                <Options
                  compoId={compoId}
                  optionInputValue={options.length + 1}
                  content={option.value}
                  optionId={option.id ? option.id : option.optionNo}
                  target={option.target}
                  inavlidMessage={inavlidMessage}
                  botIsUpdated={botIsUpdated}
                  setCustomeMessageIsValid={setCustomeMessageIsValid}
                />
              </div>
            );
          })}
        </div>
      ) : (
        ""
      )}

      <div className="d-flex flex-column gap-2">
        <div className="custom-options border rounded border-secondary p-2 text-center">
          <div>
            <button
              className="border border-1 border-primary btn btn-light-primary m-1 p-0 rounded-circle"
              data-tooltip="Add Options"
              onClick={() => {
                handleAddOption({
                  questionId: chatFlow?.find(
                    (chat: any) => chat.frontendId === compoId
                  )?.id,
                  optionNo: targetComponent.options.length + 1,

                  value: optionInputValue?.optionvalue,
                  target: optionInputValue?.optiontarget,
                });
              }}
            >
              <i className="fa-solid fa-plus p-0 m-3"></i>
            </button>
          </div>
          <GetFieldInvalidMessage
            targetComponent={targetComponent}
            customeMessageIsValid={
              targetComponent?.question.length > 0 && customeMessageIsValid
            }
          />
        </div>

        {chatFlow.length && targetComponent?.componentTypeId != 5 && (
          <div>
            <select
              className="form-select form-select-solid"
              data-kt-select2="true"
              data-placeholder="Select option"
              data-allow-clear="true"
              onChange={(e: any) =>
                setOptionInputValue({
                  ...optionInputValue,
                  optiontarget: e.target.value,
                })
              }
              value={
                optionInputValue.optiontarget === "0"
                  ? "1"
                  : optionInputValue.optiontarget
              }
            >
              <option value="1" disabled>
                select Next Message
              </option>
              {chatFlow &&
                chatFlow
                  .filter((chat: any) => chat.frontendId !== compoId)
                  .map((chat: any, index: any) => (
                    <option key={index} value={chat.frontendId}>
                      {chat.question}
                    </option>
                  ))}
              <option value="-1">End chat</option>
            </select>
          </div>
        )}
      </div>
    </div>
  );
};

const mapStateToProps = (state: any) => {
  return {
    inputValue: state.chatFlowReducer.inputValue,
    chatFlow: state.chatFlowReducer.chatFlow,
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

export default connect(
  mapStateToProps,
  mapDispatchToProps
)(SingleChoiceComponent);
