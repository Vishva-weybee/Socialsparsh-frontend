import {
  Document,
  Image,
  Page,
  StyleSheet,
  Text,
  View,
  Font,
  Link,
} from "@react-pdf/renderer";
import moment from "moment";

import Regular from "./Fonts/Roboto-Regular.ttf";
import Bold from "./Fonts/Roboto-Medium.ttf";
import Heavy from "./Fonts/Roboto-Black.ttf";
import { InvoiceDataInterface } from "@src/app/services/user/invoice";

type Props = {
  data: InvoiceDataInterface;
};

const InvoicePDF = ({ data }: Props) => {
  Font.register({
    family: "roboto",
    fonts: [
      {
        src: Regular,
      },
      {
        src: Bold,
        fontWeight: "bold",
      },
      { src: Heavy, fontWeight: "heavy" },
    ],
  });
  const {
    subscriptionPlanName,
    price,
    dueDate,
    invoiceDate,
    invoiceNumber,
    totalAmount,
    transactionId,
    brandInformation,
    paymentMethod,
    paymentDate,
    status,
    taxAmount,
    gst,
    quantity,
    userSubPlans,
    subTotal,
    total,
    totalPaid,
    amountDue,
    otherDetails,
    paymentLink,
    paymentLogId,
    discountedPrice,
    originalPrice,
    startDate,
    endDate,
  } = data;
  const gstMap = new Map();
  gstMap.set(gst || 0, taxAmount);
  if (userSubPlans && userSubPlans.length > 0) {
    userSubPlans.forEach((subPlan) => {
      const existingGst = gstMap.get(subPlan.gst) || 0;
      gstMap.set(subPlan.gst, existingGst + subPlan.taxAmount);
    });
  }
  const ExtraGST = Array.from(gstMap.entries()).map(([percentage, amount]) => ({
    percentage,
    amount,
  }));
  const { gstNumber, mobileNumber, companyName, address1, address2, address3 } =
    brandInformation;
  const styles = StyleSheet.create({
    main: {
      padding: 30,
      fontSize: 14,
      fontFamily: "roboto",
    },
    address: {
      color: "#424242",
    },
    row: {
      display: "flex",
      flexDirection: "row",
      justifyContent: "flex-end",
      alignItems: "flex-end",
      backgroundColor: "white",
      padding: 5,
    },
    rowGray: {
      display: "flex",
      flexDirection: "row",
      justifyContent: "flex-end",
      backgroundColor: "#f0f0f0",
      alignItems: "flex-end",
      padding: 5,
    },
    col: {
      width: "5%",
      display: "flex",
      flexDirection: "row",
      justifyContent: "center",
    },
    colEnd: {
      width: "5%",
      display: "flex",
      flexDirection: "row",
      justifyContent: "flex-end",
    },
    colLongEnd: {
      width: "85%",
      display: "flex",
      flexDirection: "row",
      justifyContent: "flex-end",
    },
    colShortEnd: {
      width: "15%",
      display: "flex",
      flexDirection: "row",
      justifyContent: "flex-end",
    },
    summeryText: {
      fontWeight: "bold",
      fontSize: 15,
    },
    button: {
      width: "10%",
      backgroundColor: "#323a45",
      color: "white",
      padding: 10,
      borderRadius: 15,
      textDecoration: "none",
      textAlign: "center",
    },
  });
  const PAGE_WIDTH = 841.89;
  const FormatNumber = (num: number) =>
    new Intl.NumberFormat("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(num);
  const payNowLink = `${window.location.origin}/payment/paynow?log=${paymentLogId}&paymentLink=${paymentLink}`;
  const getValidity = (sDate: string, eDate: string) => {
    const planValidity = `${moment(sDate as string).format(
      "DD-MM-YYYY"
    )} to ${moment(eDate as string).format("DD-MM-YYYY")}`;
    return planValidity;
  };
  return (
    <>
      <Document>
        <Page
          size={{ width: PAGE_WIDTH, height: PAGE_WIDTH * 1.41 }}
          style={styles.main}
        >
          <View
            style={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "space-between",
            }}
          >
            <Image
              source={`${window.location.origin}/media/logo/logo%20black.png`}
              style={{ height: 50, width: 94 }}
            />
            <View
              style={{
                display: "flex",
                justifyContent: "flex-end",
                alignItems: "flex-end",
              }}
            >
              <Text style={{ fontWeight: "bold", fontSize: 20 }}>
                {invoiceNumber ? "INVOICE" : "ESTIMATE"}
              </Text>
              {invoiceNumber && (
                <Text style={{ fontWeight: "bold", color: "gray" }}>
                  # {invoiceNumber}
                </Text>
              )}
              {invoiceNumber && (
                <Text
                  style={{
                    fontWeight: "bold",
                    color: `${status == "Paid" ? "green" : "red"}`,
                  }}
                >
                  {status.toUpperCase()}
                </Text>
              )}
              {status.toUpperCase() === "UNPAID" && (
                <Link src={payNowLink}>Click here to Pay</Link>
              )}
            </View>
          </View>
          <View
            style={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "space-between",
              marginTop: 50,
            }}
          >
            <View>
              <Text style={{ fontWeight: "bold" }}>
                Social Sparsh Techmark Pvt. Ltd.
              </Text>
              <Text style={styles.address}>
                601, Nakshatra Heights, 150 Ft Ring Road
              </Text>
              <Text style={styles.address}>Rajkot - 360005. Gujarat.</Text>
              <Text style={styles.address}>+91 8866966980</Text>
              <Text style={styles.address}>GSTIN: 24ABJCS4059C1ZG</Text>
            </View>
            <View
              style={{
                display: "flex",
                justifyContent: "flex-start",
                alignItems: "flex-end",
              }}
            >
              <Text style={{ fontWeight: "bold" }}>Bill To:</Text>
              <Text style={{ fontWeight: "bold" }}>{companyName}</Text>
              {address1 && <Text style={styles.address}>{`${address1}`}</Text>}
              {address2 && <Text style={styles.address}>{`${address2}`}</Text>}
              {address3 && <Text style={styles.address}>{`${address3}`}</Text>}
              <Text style={styles.address}>{mobileNumber}</Text>
              <Text style={styles.address}>GSTIN: {gstNumber || "NA"}</Text>
            </View>
          </View>

          <View
            style={{
              display: "flex",
              justifyContent: "flex-end",
              alignItems: "flex-end",
              marginTop: 50,
            }}
          >
            <Text>
              {invoiceNumber ? "Invoice" : "Estimate"} Date : {moment(invoiceDate).format("DD-MM-YYYY")}
            </Text>
            <Text>Due Date: {moment(dueDate).format("DD-MM-YYYY")}</Text>
          </View>

          <View
            style={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "flex-end",
              alignItems: "flex-end",
              backgroundColor: "#323a45",
              color: "white",
              padding: 5,
              marginTop: 50,
            }}
          >
            <View style={styles.col}>
              <Text>#</Text>
            </View>
            <View style={{ width: "45%" }}>
              <Text>Package</Text>
            </View>

            <View style={styles.colEnd}>
              <Text>Qty</Text>
            </View>

            <View style={styles.colShortEnd}>
              <Text>Price</Text>
            </View>
            <View style={styles.colShortEnd}>
              <Text>GST</Text>
            </View>
            <View style={styles.colShortEnd}>
              <Text>Amount</Text>
            </View>
          </View>
          {/* Actual Package Data  */}
          <View style={styles.row}>
            <View style={styles.col}>
              <Text>1</Text>
            </View>
            <View style={{ width: "45%" }}>
              <Text style={{ fontWeight: "bold" }}>
                {`${subscriptionPlanName} `}
                {price < originalPrice && " ( ₹" + originalPrice + " )"}
              </Text>
            </View>

            <View style={styles.colEnd}>
              <Text>{quantity}</Text>
            </View>

            <View style={styles.colShortEnd}>
              <Text>₹{FormatNumber(price)}</Text>
            </View>
            <View style={styles.colShortEnd}>
              <Text>{gst ? gst + "%" : "-"}</Text>
            </View>
            <View style={styles.colShortEnd}>
              <Text>₹{FormatNumber(totalAmount)}</Text>
            </View>
          </View>
          <View style={{ paddingLeft: 60 }}>
            <Text style={styles.address}>{otherDetails}</Text>
          </View>
          <View style={{ paddingLeft: 60 }}>
            <Text style={styles.address}>
              {`Plan Validity: ${getValidity(startDate, endDate)}`}
            </Text>
          </View>
          {userSubPlans.map((item, index) => (
            <>
              <View style={styles.row} key={index}>
                <View style={styles.col}>
                  <Text>{index + 2}</Text>
                </View>
                <View style={{ width: "45%" }}>
                  <Text style={{ fontWeight: "bold" }}>
                    {item.subscriptionPlanName}
                    {item.price < item.originalPrice &&
                      " ( ₹" + item.originalPrice + " )"}
                  </Text>
                </View>

                <View style={styles.colEnd}>
                  <Text>{item.quantity}</Text>
                </View>

                <View style={styles.colShortEnd}>
                  <Text>₹{FormatNumber(item.price)}</Text>
                </View>
                <View style={styles.colShortEnd}>
                  <Text>{item.gst ? item.gst + "%" : "-"}</Text>
                </View>
                <View style={styles.colShortEnd}>
                  <Text>₹{FormatNumber(item.totalAmount)}</Text>
                </View>
              </View>
              <View style={{ paddingLeft: 60 }}>
                <Text style={styles.address}>{item.otherDetails}</Text>
              </View>
              <View style={{ paddingLeft: 60 }}>
                <Text style={styles.address}>
                  {`Plan Validity: ${getValidity(
                    item.startDate,
                    item.endDate
                  )}`}
                </Text>
              </View>
            </>
          ))}
          {/* Summary Start  */}
          <View style={{ ...styles.rowGray, marginTop: 50 }}>
            <View style={styles.colLongEnd}>
              <Text style={styles.summeryText}>Total Taxable Amount</Text>
            </View>
            <View style={styles.colShortEnd}>
              <Text>₹{FormatNumber(subTotal)}</Text>
            </View>
          </View>
          {ExtraGST.map(
            (itemGst, index) =>
              itemGst.percentage > 0 && (
                <View style={styles.row} key={index}>
                  <View style={styles.colLongEnd}>
                    <Text style={styles.summeryText}>
                      {itemGst.percentage}% GST
                    </Text>
                  </View>
                  <View style={styles.colShortEnd}>
                    <Text>₹{FormatNumber(itemGst.amount)}</Text>
                  </View>
                </View>
              )
          )}

          <View style={styles.rowGray}>
            <View style={styles.colLongEnd}>
              <Text style={styles.summeryText}>Total Invoice Amount</Text>
            </View>
            <View style={styles.colShortEnd}>
              <Text>₹{FormatNumber(total)}</Text>
            </View>
          </View>
          <View style={styles.row}>
            <View style={styles.colLongEnd}>
              <Text style={styles.summeryText}>Amount Paid</Text>
            </View>
            <View style={styles.colShortEnd}>
              <Text>₹{FormatNumber(totalPaid)}</Text>
            </View>
          </View>
          <View style={styles.rowGray}>
            <View style={styles.colLongEnd}>
              <Text style={styles.summeryText}>Amount Due</Text>
            </View>
            <View style={styles.colShortEnd}>
              <Text>₹ {FormatNumber(amountDue)}</Text>
            </View>
          </View>

          {status == "Paid" && (
            <>
              <View
                style={{
                  display: "flex",
                  flexDirection: "row",
                  backgroundColor: "white",
                  padding: 5,
                  marginTop: 50,
                }}
              >
                <Text style={{ fontWeight: "bold", fontSize: 20 }}>
                  Transaction:
                </Text>
              </View>
              <View
                style={{
                  ...styles.row,
                  marginTop: 10,
                  borderBottom: 1,
                }}
              >
                <View style={{ width: "25%" }}>
                  <Text>Transaction ID</Text>
                </View>
                <View style={{ width: "25%" }}>
                  <Text>Payment Mode</Text>
                </View>

                <View style={{ width: "25%" }}>
                  <Text>Payment Date</Text>
                </View>

                <View style={{ width: "25%" }}>
                  <Text>Amount</Text>
                </View>
              </View>
              <View style={{ ...styles.row }}>
                <View style={{ width: "25%" }}>
                  <Text>{transactionId}</Text>
                </View>
                <View style={{ width: "25%" }}>
                  <Text>{paymentMethod}</Text>
                </View>

                <View style={{ width: "25%" }}>
                  <Text>{moment(paymentDate).format("DD-MM-YYYY")}</Text>
                </View>

                <View style={{ width: "25%" }}>
                  <Text>₹{FormatNumber(total)}</Text>
                </View>
              </View>
            </>
          )}

          {status == "Unpaid" && (
            <View style={{ marginTop: 20, alignItems: "flex-end" }}>
              <Link src={payNowLink} style={styles.button}>
                Pay Now
              </Link>
            </View>
          )}
        </Page>
      </Document>
    </>
  );
};

export default InvoicePDF;
