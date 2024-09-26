import { useEffect, useState } from 'react';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface PartnerList {
  id: string;
  name: string;
  email: string;
}

interface Props {
  partnerListData: PartnerList[];
  partnerId: string;
  index: number;
  handleSelectPartnerId: (id: string, index: number) => void;
}

const DropdownPartnerList = ({
  partnerListData,
  partnerId,
  index,
  handleSelectPartnerId,
}: Props) => {
  const [partnerKeyword, setPartnerKeyword] = useState<string>('');

  useEffect(() => {
    if (partnerId) {
      const partner = partnerListData.find((data) => data.id === partnerId);
      const keyword = partner?.name + ' - ' + partner?.email;
      setPartnerKeyword(keyword);
    }
  }, [partnerId, partnerListData]);

  return (
    <Select
      onValueChange={(partnerId: string) => {
        handleSelectPartnerId(partnerId, index);
      }}
    >
      <SelectTrigger className="bg-background mb-1">
        <SelectValue placeholder={partnerKeyword} />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Partners</SelectLabel>
          {partnerListData
            .filter((partner: PartnerList) =>
              `${partner?.name} - ${partner?.email}`
                ?.toLowerCase?.()
                .includes(partnerKeyword?.toLowerCase()),
            )
            .map((partner) => (
              <SelectItem
                onClick={() =>
                  setPartnerKeyword(partner?.name + ' - ' + partner?.email)
                }
                key={partner.id}
                value={partner.id}
              >
                {partner.name + ' - '}
                <p className="font-normal mb-4">{partner.email}</p>
              </SelectItem>
            ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
};

export default DropdownPartnerList;
