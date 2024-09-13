import { PartnerBankingByIdResponseType } from '../../../partner';
import { Params } from '../../page';
import BankDetail from './_components/bank-detail';
import { getPartnerBankingById } from '@/services';

const PartnerDetailBanking = async ({ id }: Params) => {
  const bankingData: PartnerBankingByIdResponseType | undefined =
    await getPartnerBankingById(id);
  const data = bankingData?.data;
  // const bankingSummaryData: any | undefined = await getPartnerBankingSummaryById(id)
  // const summaryData = bankingData?.data

  return <BankDetail {...{ data }} />;
};

export default PartnerDetailBanking;
