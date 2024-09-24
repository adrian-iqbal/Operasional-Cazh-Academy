import { PartnerCampaignDetailMembershipType } from '@/app/(dashboard)/partner/partner';
import HeaderActionButton from './_components/detail-membership-table/header-action-button';
import MainContent from './_components/main-content';
import SectionHeader from '@/components/core/section-header';
import SectionWrapper from '@/components/core/section-wrapper';
import { getPartnerCampaignMembershipDetail } from '@/services';

type Params = {
  id: string;
  campaignId: string;
  membershipId: string;
};
export default async function MembershipPage({
  params,
  searchParams,
}: {
  params: Params;
  searchParams: { [key: string]: string | undefined };
}) {
  const { id, campaignId, membershipId } = params;
  const membershipData = await getPartnerCampaignMembershipDetail(
    id,
    campaignId,
    membershipId,
  );
  const data = membershipData.data;
  type DataToExportType = string[][];

  const dataToExport: DataToExportType = [
    [
      'No',
      'Date',
      'Identity ID',
      'QR Code',
      'Card No',
      'User',
      'Card Default PIN',
      'Total Balance',
      'Status',
    ],
  ];
  if (membershipData) {
    membershipData.data.forEach(
      (data: PartnerCampaignDetailMembershipType, index: number) => {
        const tempData = [
          (index + 1).toString(),
          data?.createdAt ?? '',
          data?.card?.identifyId ?? '',
          data?.card?.qrcode?.code ?? '',
          data?.card?.cardNo ?? '',
          data?.card?.user
            ? `${data?.card?.user?.name} - ${data?.card?.user?.email} - ${data?.card?.user?.phoneNumber}`
            : '-',
          data?.card?.cardPinDefault ?? '',
          data?.totalBalance ?? '',
          data?.card?.status ?? '',
        ];

        dataToExport.push(tempData);
      },
    );
  }

  const page = Number(searchParams['page'] ?? '1');
  const perPage = Number(searchParams['perPage'] ?? '10');

  const paginatedData = data?.slice((page - 1) * perPage, page * perPage);

  return (
    <div>
      <SectionWrapper isWithPagination totalData={membershipData?.data?.length}>
        <SectionHeader withSearch={false} title="Membership Detail">
          <HeaderActionButton {...{ dataToExport, membershipId }} />
        </SectionHeader>
        <MainContent {...{ data: paginatedData, id }} />
      </SectionWrapper>
    </div>
  );
}
