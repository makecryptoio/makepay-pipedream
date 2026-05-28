import makepay from "../../makepay.app.mjs";

export default {
  key: "makepay-get-payment-link",
  name: "Get Payment Link",
  description: "Get a MakePay payment link by UID.",
  version: "0.1.0",
  type: "action",
  props: {
    makepay,
    uid: {
      ...makepay.propDefinitions.paymentLinkUid,
    },
  },
  async run({ $ }) {
    const response = await this.makepay.request($, {
      path: `/api/partner/v1/makepay/payment-links/${encodeURIComponent(this.uid)}`,
    });

    $.export("$summary", `Retrieved payment link ${this.uid}`);
    return response.paymentLink || response;
  },
};

