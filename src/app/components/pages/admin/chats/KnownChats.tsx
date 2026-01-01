import ChatBox from "@src/app/components/chat/ChatBox";
import ChatUserList from "@src/app/components/chat/ChatUserList";
import React, { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient();
type Props = {};

function KnownChats({}: Props) {
  const [active, setActive] = useState(null);
  return (  
    <QueryClientProvider client={queryClient}>
      <div className="d-flex flex-column flex-lg-row">
        <ChatUserList setActive={setActive} ListType="known" />
        {active && <ChatBox activeUser={active} ListType="known" />}
      </div>
    </QueryClientProvider>
  );
}

export default KnownChats;
