'use server';
import { paymentSettingList } from '@/services';
import {
  PaymentMethodTabs,
  PaymentMethodTabsContent,
  PaymentMethodTabsList,
  PaymentMethodTabsTrigger,
} from '../components/payment-method-tab';
import { ReactNode } from 'react';
import { PaymentChannelType } from '@/types/payment-setting';
import DetailPaymentChannel from '../components/detail-payment-channel';

const TopupCazhpoin = async () => {
  const paymentSettingData = await paymentSettingList({
    transactionType: 'TOPUP_CAZHPOIN',
  });

  const tabs: {
    key: string;
    label: string;
    tabContent: JSX.Element | ReactNode;
  }[] = paymentSettingData?.data.map((payment: PaymentChannelType) => ({
    key: payment.paymentChannel,
    label: payment.name,
    tabContent: <DetailPaymentChannel {...{ payment }} />,
  }));
  return (
    <div className="bg-background rounded-xl shadow mt-12">
      <PaymentMethodTabs defaultValue={tabs[0].key}>
        <div className="flex">
          <PaymentMethodTabsList className="p-0">
            {tabs.map((tab) => (
              <PaymentMethodTabsTrigger key={tab.key} value={tab.key}>
                {tab.label}
              </PaymentMethodTabsTrigger>
            ))}
          </PaymentMethodTabsList>
          {tabs.map((tab) => (
            <PaymentMethodTabsContent key={tab.key} value={tab.key}>
              {tab.tabContent}
            </PaymentMethodTabsContent>
          ))}
        </div>
      </PaymentMethodTabs>
    </div>
  );
};

export default TopupCazhpoin;
