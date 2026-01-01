
import { CanvasModal } from "../pages/bot/EditBot/EditBotMobileModal/CanvasModal";
import { Modal } from "react-bootstrap";

import React from 'react'

interface PolicyModalProps {
    show: boolean;
    onHide: () => void;
    title: string;
    Component: React.ComponentType;
  }
  
  const PolicyModal: React.FC<PolicyModalProps> = ({ show, onHide, title, Component }) => {
    return (
      <CanvasModal 
        cancelFun={onHide} 
        cancelBtn="Close" 
        show={show} 
        onHide={onHide} 
        isButtons={false} 
        scrollable={true}
        dialogClassName="modal-lg"
        >
        <Modal.Header closeButton>
          <Modal.Title>
            <div className="head3">{title}</div>
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Component />
        </Modal.Body>
        <div className="mt-7"></div>
      </CanvasModal>
    );
  };
  
  export default PolicyModal;
  