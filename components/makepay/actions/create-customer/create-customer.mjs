import makepay from "../../makepay.app.mjs";

export default {
  key: "makepay-create-customer",
  name: "Create Customer",
  description: "Create or update a MakePay customer.",
  version: "0.1.0",
  type: "action",
  props: {
    makepay,
    email: {
      type: "string",
      label: "Email",
    },
    name: {
      type: "string",
      label: "Name",
      optional: true,
    },
    customerId: {
      type: "string",
      label: "Customer ID",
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
      path: "/api/partner/v1/makepay/customers",
      data: {
        id: this.customerId,
        email: this.email,
        name: this.name,
        metadata: this.metadata,
      },
    });

    $.export("$summary", `Created customer ${response.id || response.customerId || this.email}`);
    return response;
  },
};

