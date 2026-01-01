import { Conversations } from "@src/app/services/admin/chat";
import moment from "moment";
import React from "react";

type Props = {
  data: Conversations;
  setActive: Function;
};

function ChatUser({ data, setActive }: Props) {
  return (
    <>
      <div
        className="d-flex flex-stack py-4 cursor-pointer"
        onClick={() => setActive(data.userName)}
      >
        <div className="d-flex align-items-center">
          <div className="symbol  symbol-45px symbol-circle">
            {data.companyLogo ? (
              <img alt="Pic" src={data.companyLogo} />
            ) : (
              <span className="symbol-label  bg-light-danger text-danger fs-6 fw-bolder ">
                M
              </span>
            )}
            {false && (
              <div className="symbol-badge bg-success start-100 top-100 border-4 h-8px w-8px ms-n2 mt-n2"></div>
            )}
          </div>
          <div className="ms-5">
            <a
              //   href="#"

              className="fs-5 fw-bold text-gray-900 text-hover-primary mb-2"
            >
              {data.companyName}
            </a>
            <div className="fw-semibold text-muted">{data.userName}</div>
          </div>
        </div>

        <div className="d-flex flex-column align-items-end ms-2">
          <span className="text-muted fs-7 mb-1">
            {moment(data.lastMessageDate).fromNow()}
          </span>
          {data.unReadCount > 0 && (
            <span className="badge badge-sm badge-circle badge-light-success">
              {data.unReadCount}
            </span>
          )}
        </div>
      </div>

      <div className="separator separator-dashed d-none"></div>
    </>
  );
}

export default ChatUser;
