import { updatePaymentSetting } from '@/services';
import { toast } from '@/hooks';

const validateUpdatePaymentSetting = (data: {
  feeModel: string;
  fee: number;
  [key: string]: unknown;
}): boolean => {
  if (data.feeModel == 'PERCENT' && data.fee > 100) {
    toast({
      title: 'Error',
      description: 'Fee cannot be larger than 100%',
      variant: 'destructive',
    });
    return false;
  }

  if (data.feeModel == 'PERCENT' && data.fee <= 0) {
    toast({
      title: 'Error',
      description: 'Fee cannot be less or equal than 0%',
      variant: 'destructive',
    });
    return false;
  }

  return true;
};

export default function useActions() {
  const updatePaymentSettingAction = async (
    formData: FormData,
    paymentSettingId: string,
  ) => {
    try {
      const data = {
        instructionLink: formData.get('instructionLink'),
        feeModel: formData.get('feeModel') as string,
        vendor: formData.get('vendor'),
        status: formData.get('status'),
        minimumAmount: formData.get('minimumAmount'),
        sequence: formData.get('sequence'),
        fee: formData.get('fee') as unknown as number,
      };

      const validData = validateUpdatePaymentSetting(data);

      if (!validData) return;

      const response = await updatePaymentSetting(data, paymentSettingId);

      if (!response) {
        throw Error('Failed to update payment setting');
      }

      toast({
        title: 'Success',
        description: `payment setting updated successfully`,
      });
    } catch (error: unknown) {
      toast({
        title: 'An error occured!',
        description: (error as Error)?.message,
        variant: 'destructive',
      });
    }
  };

  return { updatePaymentSettingAction };
}
