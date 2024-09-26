import { formatDistanceToNow } from 'date-fns';

import { PartnerSummaryType } from '@/types/partner';

const PartnerSummary = ({
  partnerSummary,
}: {
  partnerSummary?: PartnerSummaryType;
}) => {
  const datas = [
    {
      key: 'user',
      label: 'Total User Partner',
      value: partnerSummary?.totalUserPartner,
    },
    {
      key: 'free',
      label: 'Free User Partner',
      value: partnerSummary?.totalFreeUser,
    },
    {
      key: 'paid',
      label: 'Paid User Partner',
      value: partnerSummary?.totalPaidUser,
    },
    {
      key: 'active',
      label: 'Active User Partner',
      value: partnerSummary?.totalActiveUser,
    },
    {
      key: 'last_update',
      label: 'Last Update',
      value: (
        <div>
          {partnerSummary?.lastUpdate
            ? formatDistanceToNow(new Date(partnerSummary?.lastUpdate), {
                addSuffix: true,
              })
            : '-'}
        </div>
      ),
    },
  ];
  return (
    <section className="flex flex-row items-center py-4">
      {datas.map((data) => {
        return (
          <div key={data.key} className="flex-1">
            <div className="text-text-weaker text-sm">{data.label}</div>
            <div className="text-text-neutral-strong text-2xl">
              {data.value}{' '}
              {typeof data.value === 'number' && (
                <span className="text-text-weak text-base">user</span>
              )}
            </div>
          </div>
        );
      })}
    </section>
  );
};

export default PartnerSummary;
