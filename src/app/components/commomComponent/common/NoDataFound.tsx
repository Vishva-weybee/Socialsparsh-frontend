interface Props {
  dataName?: string;
}

export const NoDataFound: React.FC<Props> = ({ dataName = "data" }) => {
  return (
    <div className="fs-md-4 fs-6 py-5 px-0" style={{ color: "black" }}>
      {`No ${dataName} Found !`}
    </div>
  );
};
