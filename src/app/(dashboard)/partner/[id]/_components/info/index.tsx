import Image from 'next/image';

import { cityList, provinceList } from '@/services/data-service';
import { partnerPackageList, getPartnerById } from '@/services/partner-service';
import { Badge } from '@/components/ui/badge';
import {
  TooltipProvider,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { PartnerByIdResponseType } from '../../../partner';
// import PartnerModal from '../../_modal/partner-modal';
import { Params } from '../../page';
import ButtonEditPartner from './button-edit-partner';
import ButtonExtendPackage from './button-extend-package';
import ButtonImplementPackage from './button-implement-package';

export default async function PartnerDetailInfo({
  id,
  searchParams,
}: Params & { searchParams: { [key: string]: string | undefined } }) {
  const infoData: PartnerByIdResponseType | undefined = await getPartnerById(
    id,
  );
  const info = infoData?.data;
  const datas = [
    {
      key: 'client',
      label: 'Client',
      value: info?.client?.name,
    },
    {
      key: 'name',
      label: 'Name',
      value: info?.name,
    },
    {
      key: 'company',
      label: 'Company',
      value: info?.company,
    },
    {
      key: 'address',
      label: 'Address',
      value: info?.address,
    },
    {
      key: 'province',
      label: 'Province',
      value: info?.province,
    },
    {
      key: 'city',
      label: 'City',
      value: info?.city,
    },
    {
      key: 'phone',
      label: 'Phone',
      value: info?.phone,
    },
    {
      key: 'email',
      label: 'Email',
      value: info?.email,
    },
    {
      key: 'pic',
      label: 'PIC',
      value: info?.pic,
    },
    {
      key: 'picPhone',
      label: 'PIC Phone',
      value: info?.picPhone,
    },
    {
      key: 'status',
      label: 'Status',
      value: (
        <Badge variant={info?.status === 'active' ? 'default' : 'destructive'}>
          {info?.status}
        </Badge>
      ),
    },
    {
      key: 'package',
      label: 'Package',
      value: (
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger>
              <div className="flex flex-row items-center">
                <p>{info?.packageData?.name + ' ⓘ'}</p>
              </div>
            </TooltipTrigger>
            <TooltipContent>
              <p>{`Price: ${
                info?.packageData?.price == 0
                  ? 'Free'
                  : info?.packageData?.price
              }`}</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      ),
    },
    {
      key: 'expiredPackage',
      label: 'Expired Package',
      value: (
        <p
          className={`${
            info?.expiredDaysText?.includes('EXPIRED') ? 'text-text-danger' : ''
          }`}
        >
          {info?.expiredDaysText?.includes('EXPIRED')
            ? info?.expiredDaysText?.match(/.{1,1}/g)?.join(' ')
            : info?.expiredDaysText}
        </p>
      ),
    },
    {
      key: 'referral',
      label: 'Referral',
      value: info?.referral,
    },
    {
      key: 'imageHeaderPrinter',
      label: 'Image Header Printer',
      value: info?.imageHeaderPrinter ? (
        <Image
          src={info?.imageHeaderPrinter}
          alt="Header Printer"
          width={100}
          height={100}
          layout="responsive"
        />
      ) : (
        'not yet setup'
      ),
    },
  ];

  const provinceName = searchParams['provinceName'];

  const provincesData = await provinceList();
  const provinces = provincesData?.data;

  const citiesData = await cityList(provinceName ?? String(info?.province));
  const cities = citiesData?.data;

  const packageData = await partnerPackageList();
  const packages = packageData?.data;

  return (
    <div className="p-4">
      <div className="flex flex-row space-x-4">
        {info?.image && (
          <div className="w-60 h-60 overflow-hidden">
            <Image
              src={info?.image}
              alt="Partner Image"
              width={100}
              height={100}
              layout="responsive"
            />
          </div>
        )}
        {info && (
          <div className="flex flex-col tablet:flex-row">
            <div className="flex flex-col text-sm">
              {datas.map((data) => {
                return (
                  <div
                    key={data.key}
                    className="grid grid-cols-3 border-b border-b-border pb-3 mb-3"
                  >
                    <span>{data?.label} :</span>
                    {typeof data?.value === 'string' ||
                    typeof data?.value === null ? (
                      <span className="font-semibold">
                        {data?.value || '-'}
                      </span>
                    ) : (
                      data?.value
                    )}
                  </div>
                );
              })}
            </div>
            <div className="flex flex-col space-y-4">
              <ButtonEditPartner />
              <ButtonImplementPackage {...{ data: info }} />
              <ButtonExtendPackage {...{ data: info }} />
            </div>
          </div>
        )}
      </div>

      {/* <PartnerModal {...{ data: info, provinces, cities, packages }} /> */}
    </div>
  );
}
