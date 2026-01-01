import React, { useEffect, useState } from "react";
import { connect } from "react-redux";
import {
  deleteOptions,
  editChatMessage,
  editOptionValue,
  setOptionTarget,
} from "../../../../reducers/botReducers/EditFlow/actions";
import Select from "react-select";

export interface optionProps {
  chatFlow: any;
  compoId: any;
  optionInputValue: any;
  editMessage: any;
  content: string;
  optionId: number;
  target: string;
  setTargetForOptions: any;
  deleteTheOption: any;
  editOption: any;
  inavlidMessage: any;
  botIsUpdated: Function;
  setCustomeMessageIsValid: any;
}

const Options: React.FC<optionProps> = ({
  chatFlow,
  compoId,
  content,
  optionId,
  target,
  setTargetForOptions,
  deleteTheOption,
  editOption,
  inavlidMessage,
  botIsUpdated,
  setCustomeMessageIsValid,
}) => {
  const [optionInputValue, setOptionInputValue] = useState({
    optionvalue: "",
    optiontarget: "",
  });

  const [selectOpt, setSelectOpt] = useState<any>();
  useEffect(() => {
    if (chatFlow) {
      const temp = chatFlow
        .filter((chat: any) => chat.frontendId !== compoId)
        .map((chat: any) => {
          return { label: chat.question, value: chat.frontendId };
        });
      setSelectOpt([...temp, { label: "End Chat", value: -1 }]);
    }
  }, []);

  useEffect(() => {
    setOptionInputValue({ optionvalue: content, optiontarget: target });
  }, [content, target]);

  const handleChange = (e: any) => {
    setOptionInputValue({ ...optionInputValue, optiontarget: e.target.value });
    setTargetForOptions(compoId, e.target.value, optionId);
    botIsUpdated();
    setCustomeMessageIsValid(undefined);
  };

  const handleDelete = () => {
    deleteTheOption(compoId, optionId);
    botIsUpdated();
  };

  const handleValueChange = (e: any) => {
    // if (e.key !== "Enter") return;
    setOptionInputValue({ ...optionInputValue, optionvalue: e.target.value });
    editOption(compoId, optionId, e.target.value);
    botIsUpdated();
  };

  return (
    <div className="d-flex gap-3">
      {/* <div> */}

      <div className="w-100">
        <div className="custom-options flex mb-2">
          <input
            className="custom-mess-input option-wrapper input-focus-border-line"
            type="text"
            value={optionInputValue.optionvalue}
            onChange={(e) => handleValueChange(e)}
            onKeyDown={(e) => handleValueChange(e)}
          />
        </div>

        <div>
          <select
            className="form-select form-select-solid"
            data-kt-select2="true"
            data-placeholder="Select option"
            data-allow-clear="true"
            onChange={(e: any) => handleChange(e)}
            value={
              optionInputValue.optiontarget === "0"
                ? "1"
                : optionInputValue.optiontarget
            }
          >
            <option value="1" disabled>
              Select Next Message
            </option>
            {chatFlow
              .filter((chat: any) => chat.frontendId !== compoId)
              .map((chat: any, index: any) => (
                <option key={index} value={chat.frontendId}>
                  {chat.question}
                </option>
              ))}
            <option value="-1">End chat</option>
          </select>

          {/* <Select
            className="z-index-3"
            key={compoId}
            options={selectOpt}
            placeholder={"Select Next Message"}
            defaultValue={
              chatFlow.find((chat: any) => chat.frontendId == compoId)
                ?.target == "0"
                ? null
                : chatFlow.find((chat: any) => chat.frontendId == compoId)
                    ?.target == -1
                ? { label: "End Chat", value: -1 }
                : {
                    label:
                      chatFlow.find(
                        (chat: any) =>
                          chat.frontendId ==
                          chatFlow.find(
                            (chat: any) => chat.frontendId == compoId
                          )?.target
                      )?.question || "",
                    value:
                      chatFlow.find((chat: any) => chat.frontendId == compoId)
                        ?.target || "",
                  }
            }
            onChange={(selected: any) => handleChange(selected)}
          /> */}
        </div>
        <div className="p-1">
          {inavlidMessage && (
            <span className="text-danger p1">{inavlidMessage}</span>
          )}
        </div>
      </div>

      <div className="my-auto">
        <button
          className="border border-1 border-danger rounded-circle btn btn-sm btn-light-danger m-1 p-0 px-1"
          onClick={() => handleDelete()}
        >
          <i className="fa-solid fa-close p-0 m-3"></i>
        </button>
      </div>
    </div>
  );
};

const mapStateToProps = (state: any) => {
  return {
    chatFlow: state.chatFlowReducer.chatFlow,
  };
};

const mapDispatchToProps = (dispatch: any) => {
  return {
    editMessage: (compoId: string, message: string, editableProperty: string) =>
      dispatch(editChatMessage(compoId, message, editableProperty)),
    setTargetForOptions: (compoId: string, target: string, optionID: number) =>
      dispatch(setOptionTarget(compoId, target, optionID)),
    deleteTheOption: (compoId: string, optionId: number) =>
      dispatch(deleteOptions(compoId, optionId)),
    editOption: (compoId: string, opId: number, opValue: string) =>
      dispatch(editOptionValue(compoId, opId, opValue)),
  };
};

const connectEditFlow = connect(mapStateToProps, mapDispatchToProps)(Options);
export default connectEditFlow;
