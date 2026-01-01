import ChatBox from "@src/app/components/chat/ChatBox";
import ChatUserList from "@src/app/components/chat/ChatUserList";
import React, { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient();
type Props = {};

function UnKnownChats({}: Props) {
  const [active, setActive] = useState(null);
  return (
    <QueryClientProvider client={queryClient}>
      <div className="d-flex flex-column flex-lg-row">
        <ChatUserList setActive={setActive} ListType="unknown" />
        {active && <ChatBox activeUser={active} ListType="unknown" />}
      </div>
    </QueryClientProvider>
  );
}

export default UnKnownChats;
