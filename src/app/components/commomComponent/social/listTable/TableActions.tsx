import { useNavigate } from "react-router-dom";
import { KTSVG } from "@src/_metronic/helpers";
import { useState } from "react";
type Props = {
  data: any;
  editUrl?: string;
  onStatusChange?: Function;
  statusKey?: string;
};

function TableActions({ data, editUrl, onStatusChange, statusKey }: Props) {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  return (
    <div>
      {editUrl && (
        <button
          title={"Edit"}
          onClick={() => navigate(editUrl)}
          className="btn btn-icon btn-bg-light btn-active-color-primary btn-sm me-1"
        >
          <KTSVG
            path="/media/icons/duotune/art/art005.svg"
            className="svg-icon-3"
          />
        </button>
      )}

      {statusKey && onStatusChange && (
        <button
          className="btn btn-icon btn-bg-light btn-active-color-primary btn-sm"
          title={!data[statusKey] ? "Active" : "Inactive"}
          onClick={() => {
            setLoading(true);
            onStatusChange(data.id, !data[statusKey]);
          }}
        >
          {loading ? (
            <span className="spinner-border spinner-border-sm align-middle" />
          ) : (
            <KTSVG
              path={`/media/icons/duotune/general/gen0${
                data[statusKey] === true ? "34" : "37"
              }.svg`}
              className={`svg-icon-3 ${
                data[statusKey] === true ? "text-danger" : "text-success"
              }`}
            />
          )}
        </button>
      )}
    </div>
  );
}

export default TableActions;
