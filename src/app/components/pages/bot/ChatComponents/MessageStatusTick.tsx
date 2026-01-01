import React from 'react';

interface MessageStatusTickProps {
  /**
   * Indicates if this is a bot conversation message
   * Bot conversation messages don't show status ticks
   */
  isBotConversation?: boolean;
  
  /**
   * Message status for campaign messages
   * - 'sent' or 'Sent': Single tick (grey)
   * - 'delivered' or 'Delivered': Double tick (grey)
   * - 'read' or 'Read': Double tick (green/blue)
   */
  status?: string;
  
  /**
   * Alternative way to specify status using boolean flags
   */
  isSent?: boolean;
  isDelivered?: boolean;
  isRead?: boolean;
}

const MessageStatusTick: React.FC<MessageStatusTickProps> = ({
  isBotConversation = false,
  status,
  isSent = false,
  isDelivered = false,
  isRead = false,
}) => {
  // Don't show ticks for bot conversation messages
  if (isBotConversation) {
    return null;
  }

  // Determine status from props
  const normalizedStatus = status?.toLowerCase();
  const showRead = isRead || normalizedStatus === 'read';
  const showDelivered = isDelivered || normalizedStatus === 'delivered' || showRead;
  const showSent = isSent || normalizedStatus === 'sent' || showDelivered;

  // If no status at all, don't show anything
  if (!showRead && !showDelivered && !showSent) {
    return null;
  }

  // Determine which icon to show
  let iconClass = '';
  let colorClass = '';

  if (showRead) {
    // Read: Green/Blue double tick
    iconClass = 'fas fa-check-double';
    colorClass = 'text-primary'; // Primary color (blue) to indicate read
  } else if (showDelivered) {
    // Delivered: Grey double tick
    iconClass = 'fas fa-check-double';
    colorClass = 'text-muted';
  } else if (showSent) {
    // Sent: Grey single tick
    iconClass = 'fas fa-check';
    colorClass = 'text-muted';
  }

  return (
    <i 
      className={`${iconClass} ${colorClass}`} 
      style={{ fontSize: '12px' }}
      title={showRead ? 'Read' : showDelivered ? 'Delivered' : 'Sent'}
    />
  );
};

export default MessageStatusTick;

