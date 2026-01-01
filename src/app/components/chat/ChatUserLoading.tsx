import React from "react";
import Placeholder from "@assets/images/placeholder.jpg";
type Props = {};

const ChatUserLoading = (props: Props) => {
  return (
    // <div className="placeholder-glow">
    <div className="d-flex flex-stack py-4">
      <div className="d-flex align-items-center">
        <div className="symbol placeholder symbol-45px symbol-circle">
          <img alt="Pic" src={Placeholder} />
        </div>
        <div className="ms-5 row">
          <a href="#" className="placeholder text-muted mb-2 rounded">
            User Company
          </a>
          <div className="placeholder text-muted rounded">user Number</div>
        </div>
      </div>
      <div className="d-flex flex-column align-items-end">
        <div className=" placeholder text-muted rounded">time Ago</div>
      </div>
    </div>
    // </div>
  );
};

export default ChatUserLoading;
