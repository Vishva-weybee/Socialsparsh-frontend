import React from "react";
import { Link } from "react-router-dom";

type Props = {};

function PaymentSuccess({}: Props) {
  return (
    <>
      <style>
        {`body {
        display: flex;
        align-items: center;
        justify-content: center;
        height: 100vh;
        background-color: #f8f9fa;
    }

    .loading-container {
        text-align: center;
    }

    .loading-text {
        margin-top: 20px;
        font-size: 1.5rem;
    }
    .loading-small {
        margin-top: 20px;
        font-size: 1rem;
    }`}
      </style>
      <div className="container">
        <div className="loading-container">
          <div className="f-modal-alert">
            <div className="f-modal-icon f-modal-success animate">
              <span className="f-modal-line f-modal-tip animateSuccessTip"></span>
              <span className="f-modal-line f-modal-long animateSuccessLong"></span>
              <div className="f-modal-placeholder"></div>
              <div className="f-modal-fix"></div>
            </div>
          </div>
          <p className="loading-text">Thank You !</p>
          <p className="loading-text">
            <Link to="/">Click Here</Link> to go to Social Sparsh account.
          </p>
        </div>
      </div>
    </>
  );
}

export default PaymentSuccess;
