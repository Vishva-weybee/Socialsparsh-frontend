import { ReactNode } from "react";
import "./styles.scss";
type Props = {
  children: ReactNode;
};

function WebLayout({ children }: Props) {
  return <>{children}</>;
}

export default WebLayout;
