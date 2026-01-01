import React, { useEffect, useState } from "react";
import { connect } from "react-redux";
import { editChatMessage } from "../../../reducers/botReducers/EditFlow/actions";
import Select from "react-select";

interface OptionModel {
  frontendId: any;
  id: number;
  inputText: string;
  label: string;
  question: string;
  questionType: string;
  target: number;
}

interface Props {
  options: OptionModel[];
  endChat: boolean;
  compoId: any;
  chatFlow: any;
  editChatFlow: any;
  target_ID: any;
  setTarget_ID: any;
  optionId: number;
  botIsUpdated: Function;
}

const Dropdown: React.FC<Props> = ({
  options,
  endChat,
  compoId,
  chatFlow,
  editChatFlow,
  target_ID,
  setTarget_ID,
  optionId,
  botIsUpdated,
}) => {
  const [opt, setOpt] = useState<any>();

  useEffect(() => {
    if (options) {
      const updateOption = options.map((option: any) => {
        return { label: option.question, value: option.frontendId };
      });

      if (endChat) {
        setOpt([...updateOption, { label: "End Chat", value: -1 }]);
      } else {
        setOpt([...updateOption]);
      }
    }
  }, [options]);

  const handleChange = (selected: any) => {
    editChatFlow(compoId, selected.value, "target");
    setTarget_ID(
      selected.value !== -1
        ? chatFlow.find((chat: any) => chat.frontendId === compoId)?.target
        : -1
    );
    botIsUpdated();
  };

  return (
    <div>
      {/* <select
        className="form-select form-select-solid"
        data-kt-select2="true"
        data-placeholder="Select option"
        data-allow-clear="true"
        onChange={(e: any) => handleChange(e)}
        value={target_ID == "0" ? "1" : target_ID}
      >
        <option value="1" disabled>
          Select Next Message
        </option>
        {options.map((chat: any, index: number) => (
          <option key={index} value={chat.frontendId}>
            {chat.question}
          </option>
        ))}
        {endChat && <option value={-1}>End Chat</option>}
      </select> */}

      {opt?.length > 0 && (
        <Select
          key={compoId}
          options={opt}
          placeholder={"Select Next Message"}
          defaultValue={
            chatFlow.find((chat: any) => chat.frontendId == compoId)?.target ==
            "0"
              ? null
              : chatFlow.find((chat: any) => chat.frontendId == compoId)
                  ?.target == -1
              ? { label: "End Chat", value: -1 }
              : {
                  label:
                    chatFlow.find(
                      (chat: any) =>
                        chat.frontendId ==
                        chatFlow.find((chat: any) => chat.frontendId == compoId)
                          ?.target
                    )?.question || "",
                  value:
                    chatFlow.find((chat: any) => chat.frontendId == compoId)
                      ?.target || "",
                }
          }
          onChange={(selected: any) => handleChange(selected)}
        />
      )}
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
    editChatFlow: (
      chatCompoId: number,
      message: any,
      editableProperty: string
    ) => dispatch(editChatMessage(chatCompoId, message, editableProperty)),
  };
};

const connectEditFlow = connect(mapStateToProps, mapDispatchToProps)(Dropdown);
export default connectEditFlow;
