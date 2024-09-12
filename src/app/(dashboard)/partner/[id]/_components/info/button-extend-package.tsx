'use client';
import { extendPartnerPackage } from '@/services/partner-service';
import { useSnackbarService } from '@/services/use-snackbar-service';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { PartnerByIdType } from '../../../partner';

type Props = {
  data: PartnerByIdType;
};

const ButtonExtendPackage = ({ data }: Props) => {
  const router = useRouter();
  const snackbar = useSnackbarService();

  if (!data?.packageData?.isDefault) {
    return (
      <Button
        className="tablet:mx-4"
        onClick={() =>
          extendPartnerPackage(data?.id)
            .then((response) => {
              snackbar.success(response.message);
              router.refresh();
            })
            .catch((error) => {
              snackbar.error(error.message);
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
