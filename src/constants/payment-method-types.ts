interface IPaymentMethodType {
  label: string;
  value: string;
}
export const paymentMethodTypes: IPaymentMethodType[] = [
  {
    label: "Virtual Account",
    value: "virtual_account",
  },
  {
    label: "E-Money",
    value: "e_money",
  },
  {
    label: "Retail",
    value: "retail",
  },
  {
    label: "QRIS",
    value: "qris",
  },
];
