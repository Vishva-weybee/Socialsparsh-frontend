/* eslint-disable jsx-a11y/anchor-is-valid */
import { FC } from "react";
import { connect } from "react-redux";
import { KTSVG } from "../../../../../_metronic/helpers";
import { replaceImage } from "../../../../helpers/helperFunction";
import BotChatInner from "./BotChatInner";

export interface Props {
  chatFlow: object;
  loading: boolean;
  botName: string;
  botAvatar: any;
}

const BotDrawerMessenger: FC<Props> = ({ botName, botAvatar }) => {
  return (
    <>
      {
        <div
          id="kt_drawer_chat"
          className="bg-body"
          data-kt-drawer="true"
          data-kt-drawer-name="chat"
          data-kt-drawer-activate="true"
          data-kt-drawer-overlay="true"
          data-kt-drawer-width="{default:'100vw', 'sm': '500px'}"
          data-kt-drawer-direction="end"
          data-kt-drawer-toggle="#kt_bot_drawer_chat_toggle"
          data-kt-drawer-close="#kt_drawer_chat_close"
        >
          <div
            className="card w-100 rounded-0 bot-drawer-messanger"
            id="kt_drawer_chat_messenger"
          >
            <div
              className="card-header p-md-5 p-2 botchat-header"
              id="kt_drawer_chat_messenger_header"
            >
              <div className="d-flex align-items-center flex-grow-1 ">
                <div className="symbol symbol-45px me-5">
                  <img
                    src={`${botAvatar}`}
                    alt=""
                    onError={(err: any) => replaceImage(err)}
                    className="border object-fit-contain"
                  />
                </div>
                <div className="d-flex flex-column">
                  <a
                    href="#"
                    className="text-gray-800 text-hover-primary fs-6 fw-bold"
                  >
                    {botName}
                  </a>
                  <div className="mb-0 lh-1">
                    <span className="badge badge-success badge-circle w-8px h-8px me-1"></span>
                    <span className="fs-7 fw-bold text-gray-400">Active</span>
                  </div>
                </div>
              </div>

              <div className="card-toolbar m-0">
                <div
                  className="btn btn-sm btn-icon btn-active-light-primary"
                  id="kt_drawer_chat_close"
                >
                  <KTSVG
                    path="/media/icons/duotune/arrows/arr061.svg"
                    className="svg-icon-2"
                  />
                </div>
              </div>
            </div>

            <BotChatInner isDrawer={true} botName={botName} />
          </div>
        </div>
      }
    </>
  );
};

const mapStateToProps = (state: any) => {
  return {
    loading: state.testFlowReducer.loading,
    chatFlow: state.testFlowReducer.botTestFlow,
    botName: state.chatFlowReducer.botName,
    botAvatar: state.chatFlowReducer.botDetail.avatar,
  };
};

const connectEditFlow = connect(mapStateToProps)(BotDrawerMessenger);
export default connectEditFlow;
