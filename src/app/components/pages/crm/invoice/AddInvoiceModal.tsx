import React, { useState, useMemo, useEffect } from "react";
import { Modal } from "react-bootstrap";
import { Formik, Form, Field, FieldArray, ErrorMessage } from "formik";
import Select from "react-select";
import { useQuery } from "@tanstack/react-query";
import {
  fetchAllContacts,
  fetchInquiryList,
  createBillApi,
} from "../core/_requests";
import { showToastMessageSuccess } from "@src/app/helpers/helperFunction";
import moment from "moment";

const AddInvoiceModal = ({ show, handleClose, onSuccess, createFrom }: any) => {
  const [isInvoice, setIsInvoice] = useState(false);

  // 1. Fetch Data for Dropdowns
  const { data: contactData } = useQuery({
    queryKey: ["contacts"],
    queryFn: fetchAllContacts,
    enabled: show,
  });
  const { data: inquiryData } = useQuery({
    queryKey: ["inquiries"],
    queryFn: () => fetchInquiryList({ PageSize: 100 }),
    enabled: show && createFrom === "inquiry",
  });

  const contactOptions = useMemo(
    () =>
      contactData?.data?.map((c: any) => ({
        value: c.id,
        label: `${c.firstName} ${c.lastName}`,
        phone: c.phoneNumber,
      })),
    [contactData]
  );
  const inquiryOptions = useMemo(
    () =>
      inquiryData?.data?.records?.map((i: any) => ({
        value: i.id,
        label: `${i.firstName} - ${i.productService}`,
        raw: i,
      })),
    [inquiryData]
  );

  return (
    <Modal show={show} onHide={handleClose} centered size="xl">
      <Modal.Header closeButton>
        <Modal.Title>Create {isInvoice ? "Invoice" : "Estimate"}</Modal.Title>
      </Modal.Header>

      <Formik
        initialValues={{
          contactId: "",
          isInvoice: false,
          status: 1,
          billDate: moment().format("YYYY-MM-DD"),
          items: [
            { itemDescription: "", quantity: 1, rate: 0, taxPercentage: 18 },
          ],
        }}
        onSubmit={async (values) => {
          const res = await createBillApi({ ...values, isInvoice });
          if (res.success) {
            showToastMessageSuccess(res.message);
            onSuccess();
            handleClose();
          }
        }}
      >
        {({ values, setFieldValue }) => (
          <Form>
            <Modal.Body>
              <div className="row mb-10">
                <div className="col-md-4">
                  <label className="form-label fw-bold">Document Type</label>
                  <div className="form-check form-switch form-check-custom mt-2">
                    <input
                      className="form-check-input w-50px h-25px"
                      type="checkbox"
                      checked={isInvoice}
                      onChange={(e) => setIsInvoice(e.target.checked)}
                    />
                    <span className="ms-3 fw-bold">
                      {isInvoice ? "Official Invoice" : "Draft Estimate"}
                    </span>
                  </div>
                </div>

                {createFrom === "inquiry" && (
                  <div className="col-md-8">
                    <label className="form-label fw-bold">
                      Pull from Inquiry
                    </label>
                    <Select
                      options={inquiryOptions}
                      onChange={(opt: any) => {
                        const inq = opt.raw;
                        setFieldValue("contactId", inq.contactId);
                        // Auto-create rows from the product string (e.g. "Wood, Chair")
                        const productArray = inq.productService
                          .split(", ")
                          .map((p: string) => ({
                            itemDescription: p,
                            quantity: 1,
                            rate: 0,
                            taxPercentage: 18,
                          }));
                        setFieldValue("items", productArray);
                      }}
                    />
                  </div>
                )}
              </div>

              <div className="row mb-10">
                <div className="col-md-6">
                  <label className="form-label fw-bold required">
                    Bill To (Contact)
                  </label>
                  <Select
                    options={contactOptions}
                    value={contactOptions?.find(
                      (o: any) => o.value === values.contactId
                    )}
                    onChange={(o: any) => setFieldValue("contactId", o.value)}
                  />
                </div>
                <div className="col-md-6">
                  <label className="form-label fw-bold">Billing Date</label>
                  <Field
                    type="date"
                    name="billDate"
                    className="form-control form-control-solid"
                  />
                </div>
              </div>

              {/* DYNAMIC ITEMS TABLE */}
              <div className="table-responsive">
                <table className="table table-row-dashed align-middle gs-0 gy-4">
                  <thead>
                    <tr className="fw-bold text-muted border-bottom-0">
                      <th className="min-w-300px">Item Description</th>
                      <th className="min-w-100px">Qty</th>
                      <th className="min-w-150px">Rate</th>
                      <th className="min-w-100px">Tax %</th>
                      <th className="min-w-100px text-end">Total</th>
                    </tr>
                  </thead>
                  <FieldArray
                    name="items"
                    render={(arrayHelpers) => (
                      <tbody>
                        {values.items.map((item, index) => (
                          <tr key={index}>
                            <td>
                              <Field
                                name={`items.${index}.itemDescription`}
                                className="form-control form-control-solid"
                              />
                            </td>
                            <td>
                              <Field
                                type="number"
                                name={`items.${index}.quantity`}
                                className="form-control form-control-solid"
                              />
                            </td>
                            <td>
                              <Field
                                type="number"
                                name={`items.${index}.rate`}
                                className="form-control form-control-solid"
                              />
                            </td>
                            <td>
                              <Field
                                as="select"
                                name={`items.${index}.taxPercentage`}
                                className="form-select form-select-solid"
                              >
                                <option value={0}>0%</option>
                                <option value={5}>5%</option>
                                <option value={18}>18%</option>
                              </Field>
                            </td>
                            <td className="text-end fw-bold">
                              ₹
                              {item.quantity *
                                item.rate *
                                (1 + item.taxPercentage / 100)}
                            </td>
                          </tr>
                        ))}
                        <tr>
                          <td colSpan={5}>
                            <button
                              type="button"
                              className="btn btn-sm btn-light-primary"
                              onClick={() =>
                                arrayHelpers.push({
                                  itemDescription: "",
                                  quantity: 1,
                                  rate: 0,
                                  taxPercentage: 18,
                                })
                              }
                            >
                              + Add Item
                            </button>
                          </td>
                        </tr>
                      </tbody>
                    )}
                  />
                </table>
              </div>
            </Modal.Body>
            <Modal.Footer>
              <button type="submit" className="btn btn-primary w-100">
                Save {isInvoice ? "Invoice" : "Estimate"}
              </button>
            </Modal.Footer>
          </Form>
        )}
      </Formik>
    </Modal>
  );
};

export default AddInvoiceModal;
