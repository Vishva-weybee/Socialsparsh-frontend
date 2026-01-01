import { ReactNode } from "react";
import "./style.scss";

type Props = {
  children: ReactNode;
};

function BotLayout({ children }: Props) {
  return <>{children}</>;
}

export default BotLayout;
