export const dynamic = 'force-dynamic';
import { SectionWrapper } from '@/components/layouts';
import { Navbar } from '@/components/layouts';
import PaymentSetting from './payment-setting';

const Page = () => {
  return (
    <>
      <Navbar title="Payment Setting" />
      <SectionWrapper>
        <PaymentSetting />
      </SectionWrapper>
    </>
  );
};

export default Page;
