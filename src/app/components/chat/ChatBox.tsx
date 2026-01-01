import React, { SyntheticEvent, useEffect, useRef, useState } from "react";
import ChatMessage from "./ChatMessage";
import { Messages, fetchChatMessage, fetchPaymentReminderMessage } from "@src/app/services/admin/chat";
import { useInfiniteQuery } from "@tanstack/react-query";
import { useChatUserListQuery } from "@src/app/hooks/queries/common";
import { useFormik } from "formik";
import axios from "axios";
import { SEND_CHAT_TO_USER } from "@src/app/helpers/config";
import { PLEASE_WAIT } from "@src/app/helpers/GlobalConstants";
import moment from "moment";
import { showToastMessageFailure } from "@src/app/helpers/helperFunction";

type Props = {
  activeUser: string | null;
  ListType: string;
};

function ChatBox({ activeUser, ListType }: Props) {
  const [lastHeight, setLastHeight] = useState(0);
  const [currentHeight, setCurrentHeight] = useState(0);
  const [first, setFirst] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const messagesWallRef = useRef<HTMLDivElement | null>(null);
  const { isPending, error, data, fetchNextPage, isFetching, refetch } =
    useInfiniteQuery({
      queryKey: [activeUser],
      queryFn: async ({ pageParam }) =>{
        if(ListType === "renewalreminder"){
          return fetchPaymentReminderMessage(activeUser, pageParam);
        }else{
          return fetchChatMessage(activeUser, pageParam)
        }
      },
      initialPageParam: 1,
      refetchOnWindowFocus: false,
      getNextPageParam: (lastPage) => {
        return lastPage.data.message.length >= 10
          ? lastPage.data?.pageNumber + 1
          : undefined;
      },

      retry: (failureCount, error) => false,
    });

  const UserList = useChatUserListQuery(ListType);
  useEffect(() => {
    UserList.refetch().then(() => {
      setFirst(true);
    });
  }, [activeUser]);

  const resizeObserver = useRef<any>(null);

  useEffect(() => {
    // if (resizeObserver.current) {
    resizeObserver.current = new ResizeObserver((entries) => {
      setCurrentHeight(entries[0].contentRect.height);
    });
    if (messagesWallRef.current) {
      resizeObserver.current.observe(messagesWallRef.current);
    }
    // }

    return () => {
      if (resizeObserver.current) {
        resizeObserver.current?.disconnect();
      }
    };
  }, []);

  useEffect(() => {
    if (messagesEndRef.current) {
      if (first) {
        messagesEndRef.current.scrollTop = currentHeight;
      } else {
        messagesEndRef.current.scrollTop = currentHeight - lastHeight;
      }
    }
  }, [currentHeight]);

  const formik = useFormik({
    initialValues: {
      body: "",
    },
    onSubmit: (values, { setSubmitting }) => {
      axios.post(`${SEND_CHAT_TO_USER}${activeUser}`, values).then((res) => {
        if (res.data.success) {
          refetch().then(() => {
            if (messagesEndRef.current) {
              messagesEndRef.current.scrollTop = currentHeight;
              formik.resetForm();
            }
          });
        } else {
          showToastMessageFailure("Failed To Send Message.");
        }
        setSubmitting(false);
      });
    },
  });

  //   if (isPending) return "Loading Messages";
  if (error) return "An error has occurred: " + error.message;
  let ActiveUserName = "";
  let messages: Messages[] = [];
  let enableMsg = false;
  if (!isPending) {
    messages = data.pages.flatMap((res) => res.data.message) || [];
    ActiveUserName = data.pages[0].data.companyName || "";

    const fetched = messages.find((item) => item.userResponseBody !== null);
    if (fetched) {
      if (ActiveUserName === "") {
        ActiveUserName = JSON.parse(fetched.userResponseBody).entry[0]
          .changes[0].value.contacts[0].profile.name;
      }
      enableMsg = moment().diff(fetched.time, "hours") < 24;
    }
    messages = messages.reverse();
  }

  return (
    <div className="flex-lg-row-fluid ms-lg-7 ms-xl-10">
      <div className="card" id="kt_chat_messenger">
        <div className="card-header" id="kt_chat_messenger_header">
          <div className="card-title">
            <div className="d-flex justify-content-center flex-column me-3">
              <a
                href="#"
                className={`${
                  isPending && "placeholder"
                } fs-4 fw-bold text-gray-900 text-hover-primary me-1 mb-2 lh-1`}
              >
                {ActiveUserName}
              </a>
              {  ActiveUserName && (<span className="fs-7 fw-semibold text-muted">{activeUser}</span>)}
              {/* <div className="mb-0 lh-1">
                <span className="badge badge-success badge-circle w-10px h-10px me-1"></span>
                <span className="fs-7 fw-semibold text-muted">Active</span>
              </div> */}
            </div>
          </div>
        </div>

        <div className="card-body" id="kt_chat_messenger_body">
          <div
            className="scroll-y me-n5 pe-5 h-300px min-h-lg-650px"
            data-kt-element="messages"
            data-kt-scroll="true"
            data-kt-scroll-activate="{default: false, lg: true}"
            data-kt-scroll-dependencies="#kt_header, #kt_app_header, #kt_app_toolbar, #kt_toolbar, #kt_footer, #kt_app_footer, #kt_chat_messenger_header, #kt_chat_messenger_footer"
            data-kt-scroll-wrappers="#kt_content, #kt_app_content, #kt_chat_messenger_body"
            data-kt-scroll-offset="5px"
            ref={messagesEndRef}
            onScrollCapture={async (e: SyntheticEvent) => {
              const target = e.target as HTMLDivElement;
              if (target.scrollTop <= 0 && isFetching === false) {
                await fetchNextPage().then(() => {
                  setLastHeight(target.scrollHeight);
                  first && setFirst(false);
                });
              }
            }}
          >
            {isFetching && (
              <div className="d-flex justify-content-center align-items-center">
                <div className="spinner-border" role="status">
                  <span className="sr-only">Loading...</span>
                </div>
              </div>
            )}
            <div ref={messagesWallRef}>
              {!isPending &&
                messages.map((msg, index) => {
                  return (
                    <ChatMessage
                      key={index}
                      data={msg}
                      companyLogo={data.pages[0].data.companyLogo}
                      companyName={msg.isBusinessMessage ? msg.to : msg.from}
                    />
                  );
                })}
            </div>
          </div>
        </div>

        {enableMsg === true && (
          <div className="card-footer pt-4" id="kt_chat_messenger_footer">
            <form onSubmit={formik.handleSubmit}>
              <div className="row">
                <div className="col-12  col-lg-10">
                  <textarea
                    className="form-control form-control-flush border border-active active"
                    rows={1}
                    data-kt-element="input"
                    placeholder="Type a message"
                    onChange={formik.handleChange}
                    name="body"
                    value={formik.values.body}
                  ></textarea>
                </div>
                <div className="col-12 col-lg-2 align-items-center d-grid pt-2 pt-lg-0">
                  <button
                    className="btn btn-primary "
                    type="submit"
                    data-kt-element="send"
                    disabled={formik.isSubmitting}
                  >
                    {formik.isSubmitting ? PLEASE_WAIT : "Send"}
                  </button>
                </div>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}

export default ChatBox;
