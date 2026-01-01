import { ReactNode } from "react";
import "./style.scss";

type Props = {
  children: ReactNode | any;
};

function CampaignLayout({ children }: Props) {
  return children;
}

export default CampaignLayout;
