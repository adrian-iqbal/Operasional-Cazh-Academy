'use client';
import useCurrentParams from '@/hooks/use-current-params';
import { Button } from '@/components/ui/button';

const ButtonEditPartner = () => {
  const { currentParams, replace } = useCurrentParams();
  return (
    <Button
      className="tablet:mx-4"
      onClick={() => {
        currentParams.set('isEditPartner', 'true');
        replace();
      }}
      variant="secondary"
    >
      <span>Edit Partner</span>
    </Button>
  );
};

export default ButtonEditPartner;
