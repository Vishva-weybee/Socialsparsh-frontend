import React, { useEffect, useRef } from "react";
import { connect } from "react-redux";
import ErrorMessage from "../../../../helpers/ErrorMessage";
import {
  changeSequance,
  setTheInputValue,
} from "../../../../reducers/botReducers/EditFlow/actions";
import Loader from "../../../commomComponent/common/Loader";
import MessageInChat from "../ChatComponents/MessageInChat";
import { KTSVG } from "@src/_metronic/helpers";

interface addToChatFlow {
  frontendId: any;
  id: number;
  inputText: string;
  label: string;
  message: string;
  messageType: string;
  target: number;
  sequence: number;
}

export interface EditFlowProps {
  loading: string;
  chatFlow: addToChatFlow[];
  setIsCustom: any;
  setTheInputValue: Function;
  setCompoId: any;
  compoId: any;
  fetchChatFlowErr: string;
  changeSequance: any;
  botIsUpdated: Function;
  setIsBotEdit: Function;
  setIsCustomize: Function;
}

const EditFlow: React.FC<EditFlowProps> = ({
  loading,
  chatFlow,
  setIsCustom,
  setTheInputValue,
  setCompoId,
  compoId,
  fetchChatFlowErr,
  changeSequance,
  botIsUpdated,
  setIsBotEdit,
  setIsCustomize,
}) => {
  const parentRef = useRef<HTMLDivElement>(null);

  const dragCurrent = useRef<any>(null);
  const dropCurrent = useRef<any>(null);

  const handleClick = (chat: any) => {
    setIsCustom(true);
    setTheInputValue(chat.question);
    setCompoId(chat.frontendId); // set target component to clicked component
    setIsCustomize(true); // open customize message modal
  };

  useEffect(() => {
    if (compoId) {
      const findActiveMessage: any = document.querySelector(
        ".msg-container-active"
      );
      const currentActiveMessagePosition = findActiveMessage?.offsetTop;
      const parentDiv = parentRef?.current;
      if (parentDiv && currentActiveMessagePosition) {
        parentDiv.scrollTo({
          top: currentActiveMessagePosition - 20,
          behavior: "smooth",
        });
      }
    }
  }, [compoId]);

  const handleDragStart = (props: any) => {
    dragCurrent.current = props;
  };

  const handleDragEnter = (props: any) => {
    dropCurrent.current = props;
    //  handleDragEnd();
  };

  const handleDragEnd = () => {
    if (dropCurrent.current === dragCurrent.current) return;

    var updatedList = [...chatFlow];
    // Remove dragged item
    const draggedItem = updatedList.splice(dragCurrent.current, 1)[0];

    // Add dropped item

    draggedItem && updatedList.splice(dropCurrent.current, 0, draggedItem);

    const afterReplace = updatedList.map((chat, index) => {
      if (chat.sequence) {
        chat.sequence = index + 1;
      }
      return chat;
    });

    changeSequance(afterReplace);
    botIsUpdated();
  };

  return (
    <div className="edit-flow-container card">
      <div className="card-header px-md-8 px-4">
        <div className="card-title">Edit Chat Flow</div>
        <div className="card-title add-chat-mobile-btn">
          <button
            className="btn btn-sm btn-primary"
            onClick={() => setIsBotEdit(true)}
          >
            <KTSVG
              path="/media/icons/duotune/arrows/arr075.svg"
              className="svg-icon-2"
            />{" "}
            Add Component
          </button>
        </div>
      </div>
      <div className="card p-sm-5 p-3 editflow-body" ref={parentRef}>
        {loading ? (
          <div className=" m-auto">
            <Loader />
          </div>
        ) : fetchChatFlowErr ? (
          <ErrorMessage err={fetchChatFlowErr} />
        ) : (
          chatFlow?.map((chat: any, index: number) => {
            return (
              <div
                id={chat.frontendId}
                key={index}
                onClick={() => handleClick(chat)}
                onDragStart={(e) => {
                  handleDragStart(index);
                }}
                onDragEnter={(e) => {
                  handleDragEnter(index);
                }}
                onDragOver={(e) => e.preventDefault()}
                onDragEnd={handleDragEnd}
                draggable={true}
                className={`${
                  chat.frontendId === compoId ? "shadow" : "bg-hover-secondary"
                } msg-container rounded p-md-3 p-1`}
              >
                <MessageInChat botMessage={chat} />
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

const mapStateToProps = (state: any) => {
  return {
    loading: state.chatFlowReducer.loading,
    chatFlow: state.chatFlowReducer.chatFlow,
    fetchChatFlowErr: state.chatFlowReducer.errorMessage,
  };
};

const mapDispatchToProps = (dispatch: any) => {
  return {
    setTheInputValue: (input_value: any) =>
      dispatch(setTheInputValue(input_value)),
    changeSequance: (chat: any) => dispatch(changeSequance(chat)),
  };
};

const connectEditFlow = connect(mapStateToProps, mapDispatchToProps)(EditFlow);
export default connectEditFlow;
