import { disburseBankList, partnerBankingAccountList } from "@/services";
import BankingAccountTable from "./data-table";
import PartnerBankingAccountModal from "../../components/partner-banking-account-modal";

const PartnerDetailBankingAccount = async ({ id }: { id: string }) => {
  const bankingAccountData = await partnerBankingAccountList(id);
  const bankingAccount = bankingAccountData.data;
  const disburseBankData = await disburseBankList();
  const disburseBank = disburseBankData.data;

  return (
    <>
      <BankingAccountTable
        {...{ data: bankingAccount, disburseBank, partnerId: id }}
      />
      <PartnerBankingAccountModal {...{ disburseBank, partnerId: id }} />
    </>
  );
};

export default PartnerDetailBankingAccount;
