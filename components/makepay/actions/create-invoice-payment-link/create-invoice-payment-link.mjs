import makepay from "../../makepay.app.mjs";

export default {
  key: "makepay-create-invoice-payment-link",
  name: "Create Invoice Payment Link",
  description: "Create a MakePay payment link for a bookkeeping invoice.",
  version: "0.1.0",
  type: "action",
  props: {
    makepay,
    invoiceId: {
      ...makepay.propDefinitions.invoiceId,
    },
    sendPaymentRequestEmail: {
      type: "boolean",
      label: "Send Payment Request Email",
      default: true,
    },
  },
  async run({ $ }) {
    const response = await this.makepay.request($, {
      method: "POST",
      path: `/api/partner/v1/makepay/bookkeeping/invoices/${encodeURIComponent(this.invoiceId)}/payment-link`,
      data: {
        status: "active",
        sendPaymentRequestEmail: this.sendPaymentRequestEmail,
      },
    });

    const paymentLink = response.paymentLink || response;
    $.export("$summary", `Created invoice payment link ${paymentLink.uid || paymentLink.id || ""}`);
    return paymentLink;
  },
};

