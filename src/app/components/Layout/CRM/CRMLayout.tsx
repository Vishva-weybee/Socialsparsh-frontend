import { ReactNode } from "react";
// Create a crm-styles.scss if you want specific styling later
// import "./crm-styles.scss";

type Props = {
  children: ReactNode;
};

function CRMLayout({ children }: Props) {
  return <>{children}</>;
}

export default CRMLayout;
