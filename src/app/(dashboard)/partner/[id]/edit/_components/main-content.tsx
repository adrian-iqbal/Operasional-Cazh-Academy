import SectionHeader from '@/components/core/section-header';
import EditPartnerForm from './edit-partner-form';
import { getPartnerById } from '@/services';
import { provinceList, cityList } from '@/services';
import { partnerPackageList } from '@/services/partner-service';

export default async function MainContent({
  params,
  searchParams,
}: {
  params: { id: string };
  searchParams: { [key: string]: string | undefined };
}) {
  const partner = await getPartnerById(params.id);
  const partnerData = partner.data;

  const provinceName = searchParams['provinceName'];

  const provincesData = await provinceList();
  const provinces = provincesData?.data;

  const citiesData = await cityList(
    provinceName ?? String(partnerData?.province),
  );
  const cities = citiesData?.data;

  const packageData = await partnerPackageList();
  const packages = packageData?.data;
  return (
    <>
      <SectionHeader title={'Edit Partner'} withSearch={false} />

      <EditPartnerForm
        {...{ data: partnerData, provinces, cities, packages }}
      />
    </>
  );
}
