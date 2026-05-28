import { axios } from "@pipedream/platform";

export default {
  type: "app",
  app: "makepay",
  propDefinitions: {
    paymentLinkUid: {
      type: "string",
      label: "Payment Link UID",
    },
    invoiceId: {
      type: "string",
      label: "Invoice ID",
    },
  },
  auth: {
    type: "keys",
    fields: [
      {
        key: "key_id",
        label: "MakePay Key ID",
        type: "string",
      },
      {
        key: "key_secret",
        label: "MakePay Key Secret",
        type: "string",
        secret: true,
      },
      {
        key: "base_url",
        label: "Partner API Base URL",
        type: "string",
        optional: true,
        default: "https://www.makecrypto.io",
      },
    ],
  },
  methods: {
    _baseUrl() {
      return (this.$auth.base_url || "https://www.makecrypto.io").replace(/\/+$/, "");
    },
    _headers() {
      return {
        "X-MakeCrypto-Key-Id": this.$auth.key_id,
        "X-MakeCrypto-Key-Secret": this.$auth.key_secret,
      };
    },
    async request($, { method = "GET", path, data, params }) {
      return axios($, {
        method,
        url: `${this._baseUrl()}${path}`,
        headers: this._headers(),
        data,
        params,
      });
    },
  },
};

