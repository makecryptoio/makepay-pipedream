import makepay from "../../makepay.app.mjs";

export default {
  key: "makepay-create-bookkeeping-invoice",
  name: "Create Bookkeeping Invoice",
  description: "Create a MakePay bookkeeping invoice.",
  version: "0.1.0",
  type: "action",
  props: {
    makepay,
    customerEmail: {
      type: "string",
      label: "Customer Email",
    },
    customerName: {
      type: "string",
      label: "Customer Name",
      optional: true,
    },
    amount: {
      type: "string",
      label: "Amount",
    },
    currency: {
      type: "string",
      label: "Currency",
      default: "USD",
    },
    dueDate: {
      type: "string",
      label: "Due Date",
      optional: true,
    },
    lineItems: {
      type: "object",
      label: "Line Items",
      optional: true,
    },
    metadata: {
      type: "object",
      label: "Metadata",
      optional: true,
    },
  },
  async run({ $ }) {
    const response = await this.makepay.request($, {
      method: "POST",
      path: "/api/partner/v1/makepay/bookkeeping/invoices",
      data: {
        customerEmail: this.customerEmail,
        customerName: this.customerName,
        amount: this.amount,
        currency: this.currency,
        dueDate: this.dueDate,
        lineItems: this.lineItems,
        metadata: this.metadata,
      },
    });

    $.export("$summary", `Created invoice ${response.id || response.invoiceId || ""}`);
    return response;
  },
};

