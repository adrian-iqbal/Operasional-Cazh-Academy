'use client';
import { Button } from '@/components/ui/button';
import { PartnerByIdType } from '../../../partner';
import { implementPartnerPackage } from '@/services/partner-service';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks';

type Props = {
  data: PartnerByIdType;
};

const ButtonImplementPackage = ({ data }: Props) => {
  const router = useRouter();
  const { toast } = useToast();

  if (data?.package !== data?.currentPackage) {
    return (
      <Button
        className="tablet:mx-4"
        onClick={() =>
          implementPartnerPackage(data?.id)
            .then((response) => {
              toast({ title: response.message });
              router.refresh();
            })
            .catch((error) => {
              toast({ title: error.message, variant: 'destructive' });
            })
        }
      >
        <span>Implement Package</span>
      </Button>
    );
  }
  return null;
};

export default ButtonImplementPackage;
