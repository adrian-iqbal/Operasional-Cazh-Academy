'use client';
import { Button } from '@/components/ui/button';
import { PartnerByIdType } from '../../../partner';
import { implementPartnerPackage } from '@/services/partner-service';
import { useSnackbarService } from '@/services/use-snackbar-service';
import { useRouter } from 'next/navigation';

type Props = {
  data: PartnerByIdType;
};

const ButtonImplementPackage = ({ data }: Props) => {
  const router = useRouter();
  const snackbar = useSnackbarService();

  if (data?.package !== data?.currentPackage) {
    return (
      <Button
        className="tablet:mx-4"
        onClick={() =>
          implementPartnerPackage(data?.id)
            .then((response) => {
              snackbar.success(response.message);
              router.refresh();
            })
            .catch((error) => {
              snackbar.error(error.message);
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
