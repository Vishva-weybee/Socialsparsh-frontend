import { useEffect, useState, useRef } from "react";
import { useAppDispatch, useAppSelector } from "@src/app/hooks/hook";
import Loader from "@src/app/components/commomComponent/common/Loader";
import { getVisitorChat } from "@src/app/reducers/botReducers/GetVisitor/visitorAction";
import { KTSVG } from "@src/_metronic/helpers";
import OneMessage from "../ChatComponents/OneMessage";
import MessageStatusTick from "../ChatComponents/MessageStatusTick";
import moment from "moment";
import axios from "axios";
import { BASE_URL, BOT_GET_USER_INTERACTION_BY_PHONE } from "@src/app/helpers/config";
import { showToastMessageFailure, showToastMessageSuccess } from "@src/app/helpers/helperFunction";

interface props {
  visitorUUId: any;
  phoneNumber?: string;
  chatBotId?: number;
}

const Conversation = ({ visitorUUId, phoneNumber, chatBotId }: props) => {
  const dispatch = useAppDispatch();
  const { visitorChatLoading, visitorChat } = useAppSelector(
    (state) => state.visitorReducer
  );
  const [replyText, setReplyText] = useState("");
  const [sendingReply, setSendingReply] = useState(false);
  const conversationEndRef = useRef<HTMLDivElement>(null);
  const messagesContainerRef = useRef<HTMLDivElement>(null);
  const [visitorPlatform, setVisitorPlatform] = useState<string>('');
  const [visitorName, setVisitorName] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [localMessages, setLocalMessages] = useState<any[]>([]);
  const [error, setError] = useState<string | null>(null);

  // Extract fetchConversation as a reusable function (like ContactConversation.tsx)
  const fetchConversation = async () => {
    // If chatBotId is provided (from bot analytics page), use phone number-based API to include campaign messages
    if (chatBotId && phoneNumber) {
      try {
        setLoading(true);
        setError(null);
        const params: any = { phoneNumber, chatBotId };
        
        const response = await axios.get(BOT_GET_USER_INTERACTION_BY_PHONE, { params });
        
        if (response.data?.success && response.data?.data) {
          const data = response.data.data;
          setLocalMessages(data.messages || []);
          setVisitorPlatform(data.visitorPlatform || 'WhatsApp');
          setVisitorName(data.visitorName || '');
        } else {
          setError(response.data?.error?.errorMessage || "No conversation found");
        }
      } catch (err: any) {
        setError(err?.response?.data?.error?.errorMessage || "Failed to load conversation");
      } finally {
        setLoading(false);
      }
    }
    // If visitorUUId is provided and no chatBotId, use the Redux action (web bot visitors)
    else if (visitorUUId && visitorUUId !== 'undefined' && visitorUUId !== undefined) {
      dispatch(getVisitorChat({ visitorUUId: visitorUUId }));
    } 
    // Fallback: use phone number-based API without chatBotId (from WhatsApp contacts page)
    else if (phoneNumber) {
      try {
        setLoading(true);
        setError(null);
        const params: any = { phoneNumber };
        
        const response = await axios.get(BOT_GET_USER_INTERACTION_BY_PHONE, { params });
        
        if (response.data?.success && response.data?.data) {
          const data = response.data.data;
          setLocalMessages(data.messages || []);
          setVisitorPlatform(data.visitorPlatform || 'WhatsApp');
          setVisitorName(data.visitorName || '');
        } else {
          setError(response.data?.error?.errorMessage || "No conversation found");
        }
      } catch (err: any) {
        setError(err?.response?.data?.error?.errorMessage || "Failed to load conversation");
      } finally {
        setLoading(false);
      }
    }
  };

  // Fetch conversation - prioritize phone number-based API when chatBotId is provided (to include campaign messages)
  useEffect(() => {
    // ✅ Only fetch if we have at least one valid identifier (prevent unnecessary API calls when modal closes)
    if (visitorUUId || phoneNumber) {
      fetchConversation();
    }
  }, [visitorUUId, phoneNumber, chatBotId]);

  // Scroll to bottom when messages load or change
  useEffect(() => {
    if (messagesContainerRef.current) {
      messagesContainerRef.current.scrollTop = messagesContainerRef.current.scrollHeight;
    }
  }, [visitorChat, localMessages]);

  // Extract visitor platform and name from response (if available)
  useEffect(() => {
    if (visitorChat && typeof visitorChat === 'object' && !Array.isArray(visitorChat)) {
      setVisitorPlatform(visitorChat.visitorPlatform || '');
      setVisitorName(visitorChat.visitorName || '');
    }
  }, [visitorChat]);

  // Show loader if either Redux or local loading is active
  if (visitorChatLoading || loading) return <Loader />;

  // Show error if phone number fetch failed
  if (error) {
    return (
      <div className="alert alert-info d-flex align-items-center">
        <KTSVG
          path="/media/icons/duotune/general/gen044.svg"
          className="svg-icon-2hx svg-icon-info me-4"
        />
        <div className="d-flex flex-column">
          <h5 className="mb-1">No Conversation Found</h5>
          <span>{error}</span>
        </div>
      </div>
    );
  }

  // Use localMessages if fetched by phone, otherwise use Redux state
  const messages = localMessages.length > 0 
    ? localMessages 
    : (Array.isArray(visitorChat) ? visitorChat : (visitorChat?.messages || []));
  const isWebVisitor = visitorPlatform === 'Web';

  // Check if last user message is within 24 hours
  const lastUserMessage = [...(messages || [])]
    .reverse()
    .find((chat: any) => !chat.isBotMessage);
  
  // Disable reply for Web visitors; allow reply for WhatsApp within 24 hours
  const canReply = !isWebVisitor 
    && (lastUserMessage && phoneNumber && moment().diff(moment(lastUserMessage.sentDate), 'hours') < 24);

  const handleSendReply = async () => {
    if (!replyText.trim()) return;
    
    // For web visitors, phoneNumber might be IP address or UUID
    if (!phoneNumber && !visitorUUId) return;
    
    try {
      setSendingReply(true);
      const response = await axios.post(`${BASE_URL}WhatsApp/SendTextMessage`, {
        phoneNumber: phoneNumber || visitorUUId, // Use visitorUUId for web visitors if no phone
        message: replyText.trim(),
        chatBotId: chatBotId,
        isWebVisitor: isWebVisitor
      });
      
      if (response.data?.success) {
        showToastMessageSuccess(isWebVisitor ? "Message saved and will be delivered to web visitor" : "Message sent successfully");
        setReplyText("");
        // Refresh conversation using the same function (like ContactConversation.tsx)
        await fetchConversation();
      } else {
        showToastMessageFailure(response.data?.error?.errorMessage || "Failed to send message");
      }
    } catch (error: any) {
      showToastMessageFailure(error?.response?.data?.error?.errorMessage || "Failed to send message");
    } finally {
      setSendingReply(false);
    }
  };

  // Show "No conversation" message if no messages
  if (!messages || messages.length === 0) {
    return (
      <div className="alert alert-info d-flex align-items-center">
        <KTSVG
          path="/media/icons/duotune/general/gen044.svg"
          className="svg-icon-2hx svg-icon-info me-4"
        />
        <div className="d-flex flex-column">
          <h5 className="mb-1">No Conversation Yet</h5>
          <span>No messages found for this contact.</span>
        </div>
      </div>
    );
  }

  return (
    <div className="conversation-container d-flex flex-column" style={{ height: '100%' }}>
      <div ref={messagesContainerRef} className="messages-scroll-container flex-grow-1" style={{ overflowY: 'auto', minHeight: 0, paddingRight: '8px' }}>
        <div className="d-flex flex-column justify-content-end" style={{ minHeight: '100%' }}>
      {messages.map((chat: any, index: number) => (
        <div key={index} className="message-wrapper cursor-default mb-3">
          {chat.isBotMessage ? (
            <div className="d-flex flex-column align-items-end mb-1">
              <div style={{ width: 'fit-content' }}>
                {/* ✅ If QuestionText is null/blank: show "Campaign Message" if CampaignId exists, otherwise "WhatsApp Message" */}
                <OneMessage 
                  msg={
                    chat.questionText 
                      ? chat.questionText 
                      : (chat.campaignId ? "Campaign Message" : "Message")
                  } 
                  isBotMessage 
                />
              </div>
              <div className="d-flex align-items-center justify-content-end mt-1 me-2">
                <span className="text-muted fs-8">
                  {chat.sentDate ? moment(chat.sentDate).format("DD/MM/YYYY hh:mm A") : ""}
                </span>
                {/* ✅ WhatsApp-style status ticks for bot messages */}
                <span className="ms-2">
                  <MessageStatusTick
                    status={chat.status}
                    isSent={!!chat.sentDate}
                    isDelivered={!!chat.deliveredDate}
                    isRead={!!chat.readDate}
                  />
                </span>
                {chat.isLeadMessage && (
                  <span
                    title="This is marked as Lead Message"
                    className="cursor-pointer ms-2"
                  >
                    <KTSVG
                      path="/media/icons/duotune/general/gen003.svg"
                      className="badge badge-light-primary rounded-circle"
                      svgClassName="m-1 p-0"
                    />
                  </span>
                )}
              </div>
            </div>
          ) : (
            <div className="d-flex flex-column align-items-start mb-1">
              <div style={{ width: 'fit-content' }}>
                <OneMessage msg={chat.reply} />
              </div>
              <div className="mt-1 p-0">
                <span className="text-muted fs-8">
                  {chat.sentDate ? moment(chat.sentDate).format("DD/MM/YYYY hh:mm A") : ""}
                </span>
              </div>
            </div>
          )}
        </div>
      ))}
        <div ref={conversationEndRef} />
        </div>
      </div>
      
      {/* Reply Input Section - Only show if last user message is within 24 hours */}
      {canReply && (
        <div className="reply-section mt-3 pt-3 border-top">
          <div className="d-flex align-items-center gap-2">
            <input
              type="text"
              className="form-control"
              placeholder="Type your message..."
              value={replyText}
              onChange={(e) => setReplyText(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === 'Enter' && !sendingReply) {
                  handleSendReply();
                }
              }}
              disabled={sendingReply}
            />
            <button
              className="btn btn-primary"
              onClick={handleSendReply}
              disabled={!replyText.trim() || sendingReply}
              style={{ marginRight: 0 }}
            >
              {sendingReply ? (
                <span className="spinner-border spinner-border-sm m-0"></span>
              ) : (
                <KTSVG path="/media/icons/duotune/general/gen016.svg" className="svg-icon-3 m-0" />
              )}
            </button>
          </div>
          <div className="text-muted fs-8 mt-1">
            {isWebVisitor 
              ? 'Message will be delivered when visitor is active on the website'
              : `24-hour messaging window active until ${moment(lastUserMessage?.sentDate).add(24, 'hours').format('DD/MM/YYYY hh:mm A')}`
            }
          </div>
        </div>
      )}
      
      {/* Show info if 24-hour window expired for WhatsApp visitors */}
      {!isWebVisitor && lastUserMessage && !canReply && phoneNumber && (
        <div className="alert alert-warning mt-3 mb-0">
          <i className="fas fa-info-circle me-2"></i>
          24-hour messaging window expired. User must send a new message to continue the conversation.
        </div>
      )}
    </div>
  );
};

export default Conversation;
