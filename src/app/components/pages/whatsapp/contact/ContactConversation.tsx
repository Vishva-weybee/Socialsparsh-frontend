import { useEffect, useState, useRef } from "react";
import Loader from "@src/app/components/commomComponent/common/Loader";
import { KTSVG } from "@src/_metronic/helpers";
import OneMessage from "../../bot/ChatComponents/OneMessage";
import MessageStatusTick from "../../bot/ChatComponents/MessageStatusTick";
import axios from "axios";
import { BOT_GET_USER_INTERACTION_BY_PHONE, BASE_URL } from "@src/app/helpers/config";
import moment from "moment";
import { showToastMessageFailure, showToastMessageSuccess } from "@src/app/helpers/helperFunction";

interface props {
  phoneNumber: string;
  chatBotId?: number;
}

const ContactConversation = ({ phoneNumber, chatBotId }: props) => {
  const [loading, setLoading] = useState(true);
  const [conversation, setConversation] = useState<any[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [replyText, setReplyText] = useState("");
  const [sendingReply, setSendingReply] = useState(false);
  const conversationEndRef = useRef<HTMLDivElement>(null);
  const messagesContainerRef = useRef<HTMLDivElement>(null);
  const [visitorPlatform, setVisitorPlatform] = useState<string>('');

  const fetchConversation = async () => {
    try {
      setLoading(true);
      setError(null);
      const params: any = { phoneNumber };
      if (chatBotId) {
        params.chatBotId = chatBotId;
      }
      
      const response = await axios.get(BOT_GET_USER_INTERACTION_BY_PHONE, { params });
      
      if (response.data?.success && response.data?.data) {
        // Handle both old and new response format
        if (Array.isArray(response.data.data)) {
          setConversation(response.data.data);
        } else {
          setConversation(response.data.data.messages || []);
          setVisitorPlatform(response.data.data.visitorPlatform || '');
        }
      } else {
        setError(response.data?.error?.errorMessage || "No conversation found");
      }
    } catch (err: any) {
      setError(err?.response?.data?.error?.errorMessage || "Failed to load conversation");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (phoneNumber) {
      fetchConversation();
    }
  }, [phoneNumber, chatBotId]);

  // Scroll to bottom when conversation loads or changes
  useEffect(() => {
    if (messagesContainerRef.current) {
      messagesContainerRef.current.scrollTop = messagesContainerRef.current.scrollHeight;
    }
  }, [conversation]);

  const isWebVisitor = visitorPlatform === 'Web';

  // Check if last user message is within 24 hours
  const lastUserMessage = [...(conversation || [])]
    .reverse()
    .find((chat: any) => !chat.isBotMessage);
  
  // Disable reply for Web visitors; allow reply for WhatsApp within 24 hours
  const canReply = !isWebVisitor 
    && (lastUserMessage && moment().diff(moment(lastUserMessage.sentDate), 'hours') < 24);

  const handleSendReply = async () => {
    if (!replyText.trim() || !phoneNumber) return;
    
    try {
      setSendingReply(true);
      const response = await axios.post(`${BASE_URL}WhatsApp/SendTextMessage`, {
        phoneNumber: phoneNumber,
        message: replyText.trim(),
        chatBotId: chatBotId,
        isWebVisitor: isWebVisitor
      });
      
      if (response.data?.success) {
        showToastMessageSuccess(isWebVisitor ? "Message saved and will be delivered to web visitor" : "Message sent successfully");
        setReplyText("");
        // Refresh conversation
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

  if (loading) return <Loader />;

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

  if (!conversation || conversation.length === 0) {
    return (
      <div className="alert alert-info d-flex align-items-center">
        <KTSVG
          path="/media/icons/duotune/general/gen044.svg"
          className="svg-icon-2hx svg-icon-info me-4"
        />
        <div className="d-flex flex-column">
          <h5 className="mb-1">No Conversation Yet</h5>
          <span>This contact hasn't started a conversation with your WhatsApp bot.</span>
        </div>
      </div>
    );
  }

  return (
    <div className="conversation-container d-flex flex-column" style={{ height: '100%' }}>
      <div ref={messagesContainerRef} className="messages-scroll-container flex-grow-1" style={{ overflowY: 'auto', minHeight: 0, paddingRight: '8px' }}>
        <div className="d-flex flex-column justify-content-end" style={{ minHeight: '100%' }}>
      {conversation.map((chat: any, index: number) => (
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
                {/* ✅ Handle null reply - use empty string or fallback */}
                <OneMessage msg={chat.reply || ""} />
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
      {!isWebVisitor && lastUserMessage && !canReply && (
        <div className="alert alert-warning mt-3 mb-0">
          <i className="fas fa-info-circle me-2"></i>
          24-hour messaging window expired. User must send a new message to continue the conversation.
        </div>
      )}
    </div>
  );
};

export default ContactConversation;

