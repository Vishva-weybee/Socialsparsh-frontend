import React from "react";
import {
  Page,
  Text,
  View,
  Document,
  StyleSheet,
  Image,
  Font,
} from "@react-pdf/renderer";
import moment from "moment";

const styles = StyleSheet.create({
  page: { padding: 40, fontSize: 10, fontFamily: "Helvetica" },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  logo: { width: 120 },
  titleSection: { textAlign: "right" },
  title: { fontSize: 24, fontWeight: "bold", color: "#333" },
  payLink: { color: "#0066cc", fontSize: 10, marginTop: 5 },

  detailsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
    marginBottom: 20,
  },
  sellerInfo: { width: "60%" },
  billTo: { width: "35%", textAlign: "right" },
  boldText: { fontWeight: "bold", marginBottom: 2 },

  dateSection: { textAlign: "right", marginBottom: 20 },

  table: { width: "100%", marginTop: 10 },
  tableHeader: {
    flexDirection: "row",
    backgroundColor: "#333",
    color: "#fff",
    padding: 5,
    fontWeight: "bold",
  },
  tableRow: {
    flexDirection: "row",
    borderBottom: "1pt solid #eee",
    padding: 5,
    alignItems: "center",
  },

  colId: { width: "5%" },
  colDesc: { width: "45%" },
  colQty: { width: "10%", textAlign: "center" },
  colPrice: { width: "15%", textAlign: "right" },
  colGst: { width: "10%", textAlign: "center" },
  colTotal: { width: "15%", textAlign: "right" },

  summary: { marginTop: 20, alignItems: "flex-end" },
  summaryRow: {
    flexDirection: "row",
    width: "40%",
    justifyContent: "space-between",
    paddingVertical: 4,
    borderBottom: "1pt solid #eee",
  },
  summaryTotal: {
    backgroundColor: "#f9f9f9",
    fontWeight: "bold",
    borderBottom: "none",
  },
});

const CRMInvoicePDF = ({ data, brandInfo }: any) => (
  <Document>
    <Page size="A4" style={styles.page}>
      {/* Header */}
      <View style={styles.header}>
        <Image src="/media/logo/logo-black.png" style={styles.logo} />
        <View style={styles.titleSection}>
          <Text style={styles.title}>
            {data.isInvoice ? "INVOICE" : "ESTIMATE"}
          </Text>
          <Text style={styles.payLink}>Click here to Pay</Text>
        </View>
      </View>

      {/* Addresses */}
      <View style={styles.detailsRow}>
        <View style={styles.sellerInfo}>
          <Text style={styles.boldText}>
            {brandInfo?.companyName || "Social Sparsh Techmark Pvt. Ltd."}
          </Text>
          <Text>{brandInfo?.address1}</Text>
          <Text>{brandInfo?.address2}</Text>
          <Text>GSTIN: {brandInfo?.gstNumber || "N/A"}</Text>
        </View>
        <View style={styles.billTo}>
          <Text style={styles.boldText}>Bill To:</Text>
          <Text style={styles.boldText}>{data.contactName}</Text>
          <Text>{data.contactNumber}</Text>
          <Text>GSTIN: NA</Text>
        </View>
      </View>

      {/* Dates */}
      <View style={styles.dateSection}>
        <Text>
          {data.isInvoice ? "Invoice" : "Estimate"} Date:{" "}
          {moment(data.billDate).format("DD-MM-YYYY")}
        </Text>
        {data.dueDate && (
          <Text>Due Date: {moment(data.dueDate).format("DD-MM-YYYY")}</Text>
        )}
      </View>

      {/* Table */}
      <View style={styles.table}>
        <View style={styles.tableHeader}>
          <Text style={styles.colId}>#</Text>
          <Text style={styles.colDesc}>Package / Description</Text>
          <Text style={styles.colQty}>Qty</Text>
          <Text style={styles.colPrice}>Price</Text>
          <Text style={styles.colGst}>GST</Text>
          <Text style={styles.colTotal}>Amount</Text>
        </View>
        {data.items?.map((item: any, index: number) => (
          <View style={styles.tableRow} key={index}>
            <Text style={styles.colId}>{index + 1}</Text>
            <Text style={styles.colDesc}>{item.itemDescription}</Text>
            <Text style={styles.colQty}>{item.quantity}</Text>
            <Text style={styles.colPrice}>₹{item.rate}</Text>
            <Text style={styles.colGst}>{item.taxPercentage}%</Text>
            <Text style={styles.colTotal}>₹{item.rowTotal}</Text>
          </View>
        ))}
      </View>

      {/* Summary */}
      <View style={styles.summary}>
        <View style={styles.summaryRow}>
          <Text>Total Taxable Amount</Text>
          <Text>₹{data.subTotal}</Text>
        </View>
        <View style={styles.summaryRow}>
          <Text>Total GST</Text>
          <Text>₹{data.taxAmount}</Text>
        </View>
        <View style={[styles.summaryRow, styles.summaryTotal]}>
          <Text style={{ fontWeight: "bold" }}>Total Amount</Text>
          <Text style={{ fontWeight: "bold" }}>₹{data.totalAmount}</Text>
        </View>
        <View style={styles.summaryRow}>
          <Text>Amount Paid</Text>
          <Text>₹{data.amountPaid || "0.00"}</Text>
        </View>
        <View style={[styles.summaryRow, { marginTop: 5 }]}>
          <Text style={{ color: "#d9534f", fontWeight: "bold" }}>
            Amount Due
          </Text>
          <Text style={{ color: "#d9534f", fontWeight: "bold" }}>
            ₹{data.totalAmount}
          </Text>
        </View>
      </View>
    </Page>
  </Document>
);

export default CRMInvoicePDF;
