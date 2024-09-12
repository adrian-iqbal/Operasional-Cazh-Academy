'use client';
import { extendPartnerPackage } from '@/services/partner-service';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { PartnerByIdType } from '../../../partner';
import { useToast } from '@/hooks';

type Props = {
  data: PartnerByIdType;
};

const ButtonExtendPackage = ({ data }: Props) => {
  const router = useRouter();
  const { toast } = useToast();

  if (!data?.packageData?.isDefault) {
    return (
      <Button
        className="tablet:mx-4"
        onClick={() =>
          extendPartnerPackage(data?.id)
            .then((response) => {
              toast({ title: response.message });
              router.refresh();
            })
            .catch((error) => {
              toast({ title: error.message, variant: 'destructive' });
            })
        }
      >
        <span>Extend Packaga</span>
      </Button>
    );
  }
  return null;
};

export default ButtonExtendPackage;
