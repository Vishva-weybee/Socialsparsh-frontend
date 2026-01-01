import { ReactNode } from "react";
import "./styles.scss";
type Props = {
  children: ReactNode;
};

function WhatsAppLayout({ children }: Props) {
  return <>{children}</>;
}

export default WhatsAppLayout;
