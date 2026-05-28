import makepay from "../../makepay.app.mjs";

export default {
  key: "makepay-create-payment-link",
  name: "Create Payment Link",
  description: "Create a hosted MakePay payment link.",
  version: "0.1.0",
  type: "action",
  props: {
    makepay,
    title: {
      type: "string",
      label: "Title",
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
    description: {
      type: "string",
      label: "Description",
      optional: true,
    },
    orderId: {
      type: "string",
      label: "Order ID",
      optional: true,
    },
    customerEmail: {
      type: "string",
      label: "Customer Email",
      optional: true,
    },
    returnUrl: {
      type: "string",
      label: "Return URL",
      optional: true,
    },
    metadata: {
      type: "object",
      label: "Metadata",
      optional: true,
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
      path: "/api/partner/v1/makepay/payment-links",
      data: {
        status: "active",
        sendPaymentRequestEmail: this.sendPaymentRequestEmail,
        payload: {
          title: this.title,
          description: this.description,
          amount: this.amount,
          currency: this.currency,
          orderId: this.orderId,
          customerEmail: this.customerEmail,
          returnUrl: this.returnUrl,
          successUrl: this.returnUrl,
          failureUrl: this.returnUrl,
          metadata: this.metadata,
        },
      },
    });

    const paymentLink = response.paymentLink || response;
    $.export("$summary", `Created payment link ${paymentLink.uid || paymentLink.id || ""}`);
    return paymentLink;
  },
};

