import { useWindowSize } from "@src/_helpers/useWindowSize";
import { ReactNode } from "react";

type Props = {
  children: ReactNode;
};
function FixedHeader({ children }: Props) {
  const { isMobile } = useWindowSize();
  if (isMobile) {
    return (
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          height: "var(--kt-app-header-height)",
          backgroundColor: "white",
          zIndex: 100,
          paddingLeft: 10,
          paddingRight: 10,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {children}
      </div>
    );
  }
  return <>{children}</>;
}

export default FixedHeader;
