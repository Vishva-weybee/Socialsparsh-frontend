import React, { useEffect, useMemo, useState } from "react";
import { connect } from "react-redux";
import {
  deleteChatMessage,
  deleteImageFileAction,
  setTheInputValue,
} from "../../../../reducers/botReducers/EditFlow/actions";
import Dropdown from "../../../commomComponent/bot/Dropdown";
import Question from "./ComponentType/QuestionComponent";
import ImageOption from "./ComponentType/ImageComponent";
import FileOption from "./ComponentType/FileComponent";
import LinkOption from "./ComponentType/LinkComponent";
import SingleChoiceComponent from "./ComponentType/SingleChoiceComponent";
import AdditionalOptionsForQuestion from "./AdditionalOptionsForQuestion";
import { ApiComponent } from "./ComponentType/Api Component/ApiComponent";
import TriggerTextManager from "./TriggerTextManager";

interface questionOption {
  id: number;
  value: string;
  target: number;
  questionId: number;
}

interface addToChatFlow {
  frontendId: any;
  id: number;
  inputText: string;
  label: string;
  question: string;
  questionType: string;
  target: number;
  options: questionOption[];
  componentTypeId: number;
  sequence: number;
  imageOrFilePath: any;
  imageOrFileName: any;
  links: [];
  flowTriggers?: any[];
}

export interface optionModel {
  optionNo?: number;
  questionId: number;
  target: string;
  value: string;
}

export interface CustomizeMessageProps {
  botId: number | string;
  isCustom: boolean;
  inputValue: string;
  chatFlow: addToChatFlow[];
  setPlaceholders: any;
  compoId: number;
  loading: boolean;
  deleteMessage: any;
  deleteFileOrImageFromBot: Function;
  setCompoId: Function;
  isValueChanged: any;
  setIsValueChanged: any;
  isInValid?: {
    valid: boolean;
    message: string;
  };
  setIsInvalid?: any;
  customeMessageIsValid?: any;
  setCustomeMessageIsValid?: any;
  botIsUpdated: Function;
  className?: string;
  cancelFun?: Function;
}

const CustomizeMessage: React.FC<CustomizeMessageProps> = ({
  isCustom,
  chatFlow,
  setPlaceholders,
  compoId,
  loading,
  deleteMessage,
  deleteFileOrImageFromBot,
  setCompoId,
  setIsValueChanged,
  customeMessageIsValid,
  setCustomeMessageIsValid,
  botIsUpdated,
  className = "",
  cancelFun,
}) => {
  const targetComponent = useMemo(
    () => chatFlow?.find((chat: any) => chat.frontendId === compoId),
    [chatFlow, compoId]
  );

  const [target_ID, setTarget_ID] = useState(0);
  const filterComponents = [1, 8, 9, 10, 11];

  const callAfterDelete = () => {
    setCompoId(null);
  };

  const handleDelete = () => {
    const imageOrFileIds = [8, 9];
    if (
      targetComponent &&
      imageOrFileIds.includes(targetComponent.componentTypeId) &&
      targetComponent.imageOrFilePath &&
      targetComponent.imageOrFilePath.length > 0
    ) {
      deleteFileOrImageFromBot(targetComponent.frontendId);
    }

    cancelFun && cancelFun();
    deleteMessage(compoId, targetComponent?.sequence, callAfterDelete);
    setPlaceholders("");
    botIsUpdated();
  };

  return (
    <>
      {/* < div className="customize-mess-container col-sm card" > */}
      <div className={`customize-mess-container card m-0 ${className}`}>
        {/* <div className="card-header mt-5 pt-5"> */}
        <div className="card-header px-md-8 px-4">
          <div className="card-title">Customize Chat Message</div>
        </div>
        <div className="card chat-components p-md-5 p-4 justify-content-between gap-3 card-body">
          {compoId && (
            <>
              {isCustom && !loading && (
                <>
                  <div className="d-flex flex-column gap-3">
                    {targetComponent?.componentTypeId != 11 && (
                      <Question
                        targetComponent={targetComponent}
                        setIsValueChanged={setIsValueChanged}
                        compoId={compoId}
                        customeMessageIsValid={customeMessageIsValid}
                        setCustomeMessageIsValid={setCustomeMessageIsValid}
                        botIsUpdated={botIsUpdated}
                      />
                    )}
                    {targetComponent?.componentTypeId &&
                      !filterComponents.includes(
                        targetComponent?.componentTypeId
                      ) && (
                        <AdditionalOptionsForQuestion
                          botIsUpdated={botIsUpdated}
                          targetComponent={targetComponent}
                          customeMessageIsValid={customeMessageIsValid}
                        />
                      )}

                    {/* If Component is Image */}
                    {chatFlow.length &&
                      targetComponent?.componentTypeId == 8 && (
                        <>
                          <ImageOption
                            setCustomeMessageIsValid={setCustomeMessageIsValid}
                            targetComponent={targetComponent}
                            customeMessageIsValid={customeMessageIsValid}
                            setIsValueChanged={setIsValueChanged}
                            botIsUpdated={botIsUpdated}
                          />
                        </>
                      )}

                    {/* If Component is File */}
                    {chatFlow.length &&
                      targetComponent?.componentTypeId == 9 && (
                        <>
                          <FileOption
                            targetComponent={targetComponent}
                            setCustomeMessageIsValid={setCustomeMessageIsValid}
                            customeMessageIsValid={customeMessageIsValid}
                            botIsUpdated={botIsUpdated}
                          />
                        </>
                      )}

                    {/* If Component is Link */}
                    {chatFlow.length &&
                      targetComponent?.componentTypeId == 10 && (
                        <LinkOption
                          targetComponent={targetComponent}
                          setCustomeMessageIsValid={setCustomeMessageIsValid}
                          customeMessageIsValid={customeMessageIsValid}
                          botIsUpdated={botIsUpdated}
                        />
                      )}
                    {chatFlow.length &&
                      targetComponent?.componentTypeId == 5 && (
                        <SingleChoiceComponent
                          targetComponent={targetComponent}
                          customeMessageIsValid={customeMessageIsValid}
                          setIsValueChanged={setIsValueChanged}
                          setCustomeMessageIsValid={setCustomeMessageIsValid}
                          botIsUpdated={botIsUpdated}
                        />
                      )}

                    {/* {chatFlow.length && targetComponent?.componentTypeId == 11 && (
                      <ApiComponent
                        targetComponent={targetComponent}
                        customeMessageIsValid={customeMessageIsValid}
                        setIsValueChanged={setIsValueChanged}
                        setCustomeMessageIsValid={setCustomeMessageIsValid}
                        botIsUpdated={botIsUpdated}
                      />
                    )} */}

                    {/* Trigger Text Manager */}
                    <TriggerTextManager
                      frontendId={String(compoId)}
                      flowTriggers={targetComponent?.flowTriggers || []}
                      botIsUpdated={botIsUpdated}
                    />

                    {/* "Go to next message" (show if component is NOT Single choice) */}
                    {targetComponent?.componentTypeId !== 5 && (
                      <div className="mb-3">
                        <label className="custom-label d-block fs-6 fw-bold text-gray-500 mb-1">
                          Next Message
                        </label>
                        <Dropdown
                          options={chatFlow?.filter(
                            (chat: any) => chat.frontendId !== compoId
                          )}
                          endChat={true}
                          compoId={compoId}
                          target_ID={targetComponent?.target}
                          setTarget_ID={setTarget_ID}
                          optionId={0}
                          botIsUpdated={botIsUpdated}
                        />
                      </div>
                    )}
                  </div>

                  <a
                    className="btn btn-light btn-active-light-danger"
                    onClick={handleDelete}
                  >
                    Delete Message
                  </a>
                </>
              )}
            </>
          )}
        </div>
      </div>
    </>
  );
};

const mapStateToProps = (state: any) => {
  return {
    chatFlow: state.chatFlowReducer.chatFlow,
    inputValue: state.chatFlowReducer.inputValue,
    loading: state.chatFlowReducer.loading,
  };
};

const mapDispatchToProps = (dispatch: any) => {
  return {
    setPlaceholders: (input_value: any) =>
      dispatch(setTheInputValue(input_value)),
    deleteMessage: (compoId: any, sequence: number, callBack?: Function) =>
      dispatch(deleteChatMessage(compoId, sequence, callBack)),
    deleteFileOrImageFromBot: (frontendId: any) =>
      dispatch(deleteImageFileAction(frontendId)),
  };
};

const connectEditFlow = connect(
  mapStateToProps,
  mapDispatchToProps
)(CustomizeMessage);
export default connectEditFlow;
