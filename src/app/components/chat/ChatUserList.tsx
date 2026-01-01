import React, { useEffect, useState } from "react";
import ChatUser from "./ChatUser";
import ChatUserLoading from "./ChatUserLoading";
import { useChatUserListQuery } from "@src/app/hooks/queries/common";
import { useMutation } from "@tanstack/react-query";
import { showToastErrorMessage, showToastSuccessMessage } from "../pages/card/helper";
import { RenewalUserSubscriptionService } from "@src/app/reducers/billingReducer/billingService";

type Props = {
  setActive: Function;
  ListType: string;
};
export const useRenewUserPlanMutation = () => {
  return useMutation({
    mutationFn: RenewalUserSubscriptionService,
    onError: (error: any) => {
      showToastErrorMessage(error?.response?.data?.message || "Something went wrong");
    },
  });
};

const ChatUserList = ({ setActive, ListType }: Props) => {
  const [search, setSearch] = useState("");
  const { isPending, error, data, refetch } = useChatUserListQuery(
    ListType,
    search
  );
  const { mutate: renewUserPlan, isPending: isRenewing } = useRenewUserPlanMutation();

  useEffect(() => {
    const timer = setTimeout(() => {
      refetch();
    }, 500);
    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      const target = event.target as HTMLButtonElement;
      if (target.classList.contains("renew-now-btn")) {
        const paymentLink = target.getAttribute("data-paymentlink");

        if (paymentLink && !target.disabled) {
          target.disabled = true;
          const originalText = target.innerText;
          target.innerText = "Renewing...";
          let isSuccess = false;
          renewUserPlan(paymentLink, {
            onSettled: () => {
              if (!isSuccess) {
                target.disabled = false;
              }
              target.innerText = originalText;
            },
            onSuccess: (data: any) => {
              if (data?.success) {
                isSuccess = true;
                target.disabled = true;
                showToastSuccessMessage(data?.message || "Plan renewed successfully");
              }
            }
          });
        }
      }
    };

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  if (error) return <div>An error has occurred: {error.message}</div>;

  return (
    <div className="flex-column flex-lg-row-auto w-100 w-lg-300px w-xl-400px mb-10 mb-lg-0">
      <div className="card card-flush">
        <div className="card-header pt-7" id="kt_chat_contacts_header">
          <form className="w-100 position-relative">
            <i className="ki-duotone ki-magnifier fs-3 text-gray-500 position-absolute top-50 ms-5 translate-middle-y">
              <span className="path1"></span>
              <span className="path2"></span>
            </i>

            <input
              type="text"
              className="form-control form-control-solid px-5"
              name="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search Company Name or Phone Number..."
              autoComplete="off"
            />
          </form>
        </div>

        <div className="card-body pt-5" id="kt_chat_contacts_body">
          <div
            className="scroll-y me-n5 pe-5 h-200px min-h-lg-650px"
            data-kt-scroll="true"
            data-kt-scroll-activate="{default: false, lg: true}"
            data-kt-scroll-dependencies="#kt_header, #kt_app_header, #kt_toolbar, #kt_app_toolbar, #kt_footer, #kt_app_footer, #kt_chat_contacts_header"
            data-kt-scroll-wrappers="#kt_content, #kt_app_content, #kt_chat_contacts_body"
            data-kt-scroll-offset="5px"
          >
            {isPending ? (
              Array.from({ length: 8 }).map((_, i) => <ChatUserLoading key={i} />)
            ) : (
              data.data.map((item: any, index: number) => (
                <ChatUser data={item} setActive={setActive} key={index} />
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatUserList;
