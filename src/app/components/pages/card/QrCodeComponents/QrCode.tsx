import { auto } from "@popperjs/core";
import { QRCodeCanvas } from "qrcode.react";
// import { QRCode } from "react-qrcode-logo";

type props = {
  qrCodeData: any;
  cardName: string;
  qrCodename: string;
};

const QrCode = ({ qrCodeData, cardName, qrCodename }: props) => {
  const downloadQR = () => {
    const canvas: any = document.getElementById("qrCode");
    if (canvas) {
      const pngUrl = canvas
        ?.toDataURL("image/png")
        .replace("image/png", "image/octet-stream");
      let downloadLink = document.createElement("a");
      downloadLink.href = pngUrl;
      downloadLink.download = `${qrCodename}.png`;
      document.body.appendChild(downloadLink);
      downloadLink.click();
      document.body.removeChild(downloadLink);
    }
  };

  // const imageSettings = {
  //   src: qrCodeData?.logoUrl,
  //   height: 100,
  //   width: 100,
  //   excavate: false,
  // };

  // const downloadQRWithLogo = () => {
  //   const canvas: any = document.getElementById("qrCode");

  //   let width: number = 300;
  //   let height: any = 300;
  //   const context = canvas.getContext("2d");
  //   const image = new Image();
  //   // image.src = qrCodeData?.logoUrl;
  //   image.src =
  //     "https://images.pexels.com/photos/674010/pexels-photo-674010.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500";
  //   image.crossOrigin = "anonymous";
  //   image.onload = () => {
  //     context.drawImage(image, 0, 0, width, height);
  //   };

  //   const pngUrl = context
  //     ?.toDataURL("image/png")
  //     .replace("image/png", "image/octet-stream");
  //   let downloadLink = document.createElement("a");
  //   downloadLink.href = pngUrl;
  //   downloadLink.download = `${cardName} QR.png`;
  //   document.body.appendChild(downloadLink);
  //   downloadLink.click();
  //   document.body.removeChild(downloadLink);
  // };

  return (
    <div className="d-flex flex-column justify-content-center align-items-center gap-10">
      <QRCodeCanvas
        value={`${qrCodeData.htmlUrl}?source=QR`}
        className="my-qr-code"
        size={500}
        id="qrCode"
        level={"H"}
        includeMargin={true}
        // style={{ width: "100%", height: auto }}
      />
      {/* <QRCode
        id="qrCode"
        value={qrCodeData.htmlUrl}
        size={300}
        logoImage={qrCodeData?.logoUrl}
        logoHeight={80}
        logoWidth={80}
        ecLevel="H"
        qrStyle="squares"
      /> */}
      <div className="d-flex gap-5">
        <button className="btn btn-sm btn-primary" onClick={() => downloadQR()}>
          Download QR
        </button>
        {/* <button
          className="btn btn-sm btn-primary"
          // onClick={() => downloadQRWithLogo()}
        >
          Download with Logo
        </button> */}
      </div>
    </div>
  );
};

export default QrCode;
