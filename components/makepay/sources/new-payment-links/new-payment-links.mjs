import makepay from "../../makepay.app.mjs";

export default {
  key: "makepay-new-payment-links",
  name: "New Payment Links",
  description: "Emit newly observed MakePay payment links on a schedule.",
  version: "0.1.0",
  type: "source",
  dedupe: "unique",
  props: {
    makepay,
    db: "$.service.db",
    timer: {
      type: "$.interface.timer",
      default: {
        intervalSeconds: 300,
      },
    },
    limit: {
      type: "integer",
      label: "Limit",
      default: 50,
      min: 1,
      max: 100,
    },
  },
  methods: {
    emitEvent(paymentLink) {
      const id = paymentLink.uid || paymentLink.id;
      this.$emit(paymentLink, {
        id,
        summary: `Payment link ${id}`,
        ts: Date.parse(paymentLink.updatedAt || paymentLink.createdAt || new Date().toISOString()),
      });
    },
  },
  async run() {
    const response = await this.makepay.request(this, {
      path: "/api/partner/v1/makepay/payment-links",
      params: {
        limit: this.limit,
      },
    });

    const paymentLinks = response.paymentLinks || response.items || response.data || [];
    for (const paymentLink of paymentLinks) {
      this.emitEvent(paymentLink);
    }
  },
};

