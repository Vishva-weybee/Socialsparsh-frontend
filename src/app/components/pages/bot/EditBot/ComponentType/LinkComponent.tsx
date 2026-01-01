import React, { useMemo, useState } from "react";
import { LinkChatComponent } from "./Link/LinkChatComponent";
import GetFieldInvalidMessage from "./GetFieldInvalidMessage";
import { connect, useDispatch } from "react-redux";
import { Dispatch } from "redux";
import { addNewLinkInFlow } from "../../../../../reducers/botReducers/EditFlow/actions";

const LinkOption = (props: any) => {
  const {
    targetComponent,
    customeMessageIsValid,
    chatFlow,
    setCustomeMessageIsValid,
    botIsUpdated,
  } = props;

  const dispatch: Dispatch<any> = useDispatch();

  const compoId = useMemo(() => targetComponent?.frontendId, [targetComponent]);

  const notValid = useMemo(
    () =>
      customeMessageIsValid &&
      customeMessageIsValid.componentTypeId ===
        targetComponent.componentTypeId &&
      !customeMessageIsValid.isValid,
    [customeMessageIsValid]
  );

  const [link, setLink] = useState({ linkTitle: "", linkUrl: "" });

  const handleLinkAdd = () => {
    const newLink = {
      LinkNo: Number(targetComponent?.links.length) + 1,
      linkTitle: link.linkTitle,
      linkUrl: link.linkUrl,
      QuestionId: chatFlow?.find((chat: any) => chat.frontendId === compoId)
        ?.id,
    };
    if (targetComponent?.question.length > 0 && notValid) {
      setCustomeMessageIsValid(undefined);
    }
    dispatch(addNewLinkInFlow(compoId, newLink));
    setLink({ linkTitle: "", linkUrl: "" });
    botIsUpdated();
  };

  return (
    <>
      <div className="">
        {targetComponent?.links?.map((link: any, index: any) => {
          const invalidMessage =
            notValid &&
            customeMessageIsValid.invalidLinkArray?.find(
              (opt: any) => opt.opt_id == (link.id ? link.id : link.LinkNo)
            )?.message;
          return (
            <div
              className="border rounded border-secondary p-2 mb-2"
              key={index}
            >
              <LinkChatComponent
                oneLink={link}
                compoId={compoId}
                invalidMessage={invalidMessage}
                botIsUpdated={botIsUpdated}
              />
            </div>
          );
        })}
      </div>

      <div className="border rounded border-secondary p-2 text-center">
        <button
          className="border border-1 border-primary rounded-circle btn btn-light-primary m-1 p-0"
          data-tooltip="Add link"
          onClick={handleLinkAdd}
        >
          <i className="fa-solid fa-plus p-0 m-3"></i>
        </button>
        <GetFieldInvalidMessage
          targetComponent={
            targetComponent?.question.length > 0 && targetComponent
          }
          customeMessageIsValid={customeMessageIsValid}
        />
      </div>
    </>
  );
};

const mapStateToProps = (state: any) => {
  return {
    inputValue: state.chatFlowReducer.inputValue,
    chatFlow: state.chatFlowReducer.chatFlow,
  };
};

export default connect(mapStateToProps)(LinkOption);
