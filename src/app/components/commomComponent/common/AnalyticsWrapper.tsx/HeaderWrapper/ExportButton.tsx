import { KTSVG } from "@src/_metronic/helpers";
import { showToastMessageFailure } from "@src/app/helpers/helperFunction";
import { exportCampaignVisitors } from "@src/app/reducers/campaignReducers/campaignService";
import { useState } from "react";
import LoadingBtn from "../../LoadingBtn";
interface props {
  exportToExcel: any;
  sheetName: string;
  buttonText?: string;
}

function ExportButton({ exportToExcel, sheetName , buttonText }: props) {
  const [downloading, setDownloading] = useState(false);

  const handleExport = () => {
    setDownloading(true);
    exportToExcel()
      .then((res: any) => {
        setDownloading(false);
        const downloadLink = document.createElement("a");
        downloadLink.href = URL.createObjectURL(res.data);
        downloadLink.download = `${sheetName}.xlsx`;
        document.body.appendChild(downloadLink);
        downloadLink.click();
        document.body.removeChild(downloadLink);
      })
      .catch((err: any) => {
        setDownloading(false);
        showToastMessageFailure("Error occured while downloading. Try again");
      });
  };

  return (
    <button
      type="button"
      className="btn btn-light-primary"
      onClick={handleExport}
      disabled={downloading}
    >
      <KTSVG
        path="/media/icons/duotune/arrows/arr078.svg"
        className="svg-icon-2"
      />
      {downloading ? (
        <>
          <LoadingBtn name="Exporting" />
          {/* Exporting
          <span className="spinner-border spinner-border-sm align-middle ms-2"></span> */}
        </>
      ) : (
        buttonText ? buttonText : "Export"
      )}
    </button>
  );
}

export default ExportButton;
