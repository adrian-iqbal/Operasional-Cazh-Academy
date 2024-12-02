import {paymentMethodList, partnerTransactionList} from '@/services';
import TransactionTable from './transaction-data-table';
import {SearchParamsType} from '@/types/general';

const TransactionSetting = async ({
                                      id,
                                      searchParams,
                                  }: {
    id: string;
    searchParams: SearchParamsType;
}) => {
    const type =
        searchParams.type == 'all' || !searchParams.type ? '' : searchParams.type;

    const page = searchParams?.page || '1';
    const perPage = searchParams?.perPage || '10';

    const transactionData = await partnerTransactionList(id, type, page, perPage);
    const paymentMethodData = await paymentMethodList(100, 1);

    return (
        <TransactionTable
            {...{
                data: transactionData?.data,
                partnerId: id,
                paymentMethods: paymentMethodData.data?.data,
            }}
        />
    );
};

export default TransactionSetting;
