// card styles
import "./style.scss";
import { ReactNode } from "react";

type Props = {
  children: ReactNode;
};

function CardLayout({ children }: Props) {
  return <>{children}</>;
}

export default CardLayout;
