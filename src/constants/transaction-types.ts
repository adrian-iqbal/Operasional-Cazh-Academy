interface ITransactionType {
  label: string;
  value: string;
}

export const transactionTypes: ITransactionType[] = [
  {
    label: "Package Payment",
    value: "package_payment",
  },
  {
    label: "Extend Package",
    value: "extend_package",
  },
  {
    label: "Topup Cazhpoin",
    value: "topup_cazhpoin",
  },
  {
    label: "Topup Card",
    value: "topup_card",
  },
  {
    label: "Deposit Saving",
    value: "deposit_saving",
  },
  {
    label: "Donation",
    value: "donation",
  },
  {
    label: "Invoice",
    value: "invoice",
  },
];
