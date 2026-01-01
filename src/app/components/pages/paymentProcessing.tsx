import { GET_PAYMENT_STATUS, UPDATE_PAYMENT_LINK_ACCESS_STATUS } from "@src/app/helpers/config";
import axios from "axios";
import { useEffect, useState } from "react";
import Loader from "../commomComponent/common/Loader";
import { useParams } from "react-router";
import { useSearchParams } from "react-router-dom";

function PaymentProcessing() {
  const [isLoading, setIsLoading] = useState(true);
  const [isSuccess, setIsSuccess] = useState("");
  const { type } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const fetchStatus = () => {
    axios
      .get(`${GET_PAYMENT_STATUS}${localStorage.getItem("_t")}/status`)
      .then((res) => {
        const { data, status } = res;
        if (status === 200) {
          if (data.data.isPaid === true) {
            if (localStorage.getItem("_pt") === "paynow") {
              setIsSuccess("PayNowSuccess");
              localStorage.removeItem("_pt");
            } else {
              setIsSuccess("success");
            }
            setIsLoading(false);
          } else {
            setTimeout(() => {
              fetchStatus();
            }, 3000);
          }
        }
      })
      .catch((e) => {
        setIsSuccess("error");
        setIsLoading(false);
      });
  };

  const UpdatePaymentAccessStatus = async(paymentLink : string)=>{
      try {
        if(paymentLink!=""){
          axios.get(`${UPDATE_PAYMENT_LINK_ACCESS_STATUS}?paymentLink=${paymentLink}`)
        }
      }catch(error){
        console.log(error)
      }
  }

  useEffect(() => {
    if (type === "processing") {
      fetchStatus();
    } else if (type === "paynow") {
      localStorage.setItem("_t", searchParams.get("log") || "");
      localStorage.setItem("_pt", "paynow");
      UpdatePaymentAccessStatus(searchParams.get("paymentLink") || "");
      window.location.href = searchParams.get("paymentLink") || "";
    } else {
      setIsSuccess("error");
    }
  }, []);

  useEffect(() => {
    if (isSuccess !== "") {
      const redirectTimeout = setTimeout(() => {
        localStorage.removeItem("_t");
        window.location.href =
          isSuccess === "success"
            ? "/home"
            : isSuccess === "PayNowSuccess"
            ? "/payment_success"
            : "/payment_success";
      }, 8000);
      return () => clearTimeout(redirectTimeout);
    }
  }, [isSuccess]);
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
        }`}
      </style>
      <div className="container">
        <div className="loading-container">
          <>
            {/* {isLoading ? (
              <Loader />
            ) : isSuccess === "success" ? (
              <div className="f-modal-alert">
                <div className="f-modal-icon f-modal-success animate">
                  <span className="f-modal-line f-modal-tip animateSuccessTip"></span>
                  <span className="f-modal-line f-modal-long animateSuccessLong"></span>
                  <div className="f-modal-placeholder"></div>
                  <div className="f-modal-fix"></div>
                </div>
              </div>
            ) : (
              <div className="f-modal-alert">
                <div className="f-modal-icon f-modal-error animate">
                  <span className="f-modal-x-mark">
                    <span className="f-modal-line f-modal-left animateXLeft"></span>
                    <span className="f-modal-line f-modal-right animateXRight"></span>
                  </span>
                  <div className="f-modal-placeholder"></div>
                  <div className="f-modal-fix"></div>
                </div>
              </div>
            )} */}

            <p className="loading-text">
              {isLoading
                ? "Please wait..."
                : isSuccess === "success"
                ? "Your payment is Successful. Redirecting you to Home page..."
                : "Please wait..."}
            </p>
          </>
        </div>
      </div>
    </>
  );
}

export default PaymentProcessing;
