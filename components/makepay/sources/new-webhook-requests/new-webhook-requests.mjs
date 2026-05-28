import makepay from "../../makepay.app.mjs";

export default {
  key: "makepay-new-webhook-requests",
  name: "New Webhook Requests",
  description: "Emit newly observed MakePay webhook request records on a schedule.",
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
    emitEvent(webhookRequest) {
      const id = webhookRequest.id || webhookRequest.uid || webhookRequest.eventId;
      this.$emit(webhookRequest, {
        id,
        summary: `Webhook request ${id}`,
        ts: Date.parse(webhookRequest.createdAt || webhookRequest.updatedAt || new Date().toISOString()),
      });
    },
  },
  async run() {
    const response = await this.makepay.request(this, {
      path: "/api/partner/v1/makepay/webhook-requests",
      params: {
        limit: this.limit,
      },
    });

    const webhookRequests = response.webhookRequests || response.items || response.data || [];
    for (const webhookRequest of webhookRequests) {
      this.emitEvent(webhookRequest);
    }
  },
};

