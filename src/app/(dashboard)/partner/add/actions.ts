import { toast } from '@/hooks';
import { addPartner } from '@/services/partner-service';

export default function useActions() {
  const addPartnerAction = async (
    formData: FormData,
    images: { image: string; imageHeaderPrinter: string },
  ) => {
    try {
      const data = {
        name: formData.get('name') as string,
        company: formData.get('company') as string,
        address: formData.get('address') as string,
        email: formData.get('email') as string,
        phone: formData.get('phone') as string,
        pic: formData.get('pic') as string,
        picPhone: formData.get('picPhone') as string,
        image: images.image ?? (formData.get('image') as string),
      };
      const partner = await addPartner({ data });
      toast({
        title: 'Success!',
        description: `Partner ${partner.name} added successfully`,
      });
    } catch (error: unknown) {
      toast({
        title: 'An error occured!',
        description: (error as Error)?.message,
        variant: 'destructive',
      });
    }
  };

  return { addPartnerAction };
}
