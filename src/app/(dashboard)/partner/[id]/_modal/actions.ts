import { toast } from '@/hooks';
import { editPartner } from '@/services';
import { PartnerDataType } from '../../partner';

interface EditPartnerResponse {
  message: string;
  data: PartnerDataType;
}

export default function useActions() {
  const editPartnerAction = async (formData: FormData, id: string) => {
    try {
      const data = {
        name: formData.get('name') as string,
        company: formData.get('company') as string,
        address: formData.get('address') as string,
        province: formData.get('province') as string,
        city: formData.get('city') as string,
        phone: formData.get('phone') as string,
        email: formData.get('email') as string,
        pic: formData.get('pic') as string,
        picPhone: formData.get('picPhone') as string,
        image: formData.get('image') as string,
        imageHeaderPrinter: formData.get('imageHeaderPrinter') as string,
        package: formData.get('package') as string,
        status: formData.get('status') as string,
      };

      const result: EditPartnerResponse | null = await editPartner(id, data);

      if (!result) {
        throw Error('Failed to update partner');
      }

      toast({
        title: result.message,
        description: `Partner ${result.data.name} updated successfully`,
      });
    } catch (error: unknown) {
      toast({
        title: 'An error occured!',
        description: (error as Error)?.message,
        variant: 'destructive',
      });
    }
  };

  return { editPartnerAction };
}
