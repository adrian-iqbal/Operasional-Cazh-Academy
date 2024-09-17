import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { partnerCampaignSchema } from '@/schemas';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Input } from '@/components/ui/input';
import { useFormStatus } from 'react-dom';
import useActions from './actions';

type PartnerCampaignModalProps = {
  partnerId: string;
};

const SubmitButton = () => {
  const { pending } = useFormStatus();

  return <Button isLoading={pending}>Save</Button>;
};

const CancelButton = () => {
  return <AlertDialogCancel>Cancel</AlertDialogCancel>;
};

const PartnerCampaignForm = ({ partnerId }: PartnerCampaignModalProps) => {
  const { addPartnerCampaignAction } = useActions();
  const form = useForm<z.infer<typeof partnerCampaignSchema>>({
    resolver: zodResolver(partnerCampaignSchema),
    defaultValues: {
      name: '',
      image: '',
    },
  });
  return (
    <Form {...form}>
      <form
        action={(formData: FormData) =>
          addPartnerCampaignAction(formData, partnerId)
        }
      >
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Name</FormLabel>
              <FormControl>
                <Input placeholder="Name" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="image"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Image</FormLabel>
              <FormControl>
                <Input placeholder="Image" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <AlertDialogFooter className="mt-4">
          <CancelButton />
          <SubmitButton />
        </AlertDialogFooter>
      </form>
    </Form>
  );
};

const AddPartnerCampaignModal = ({ partnerId }: PartnerCampaignModalProps) => {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button>Add Campaign</Button>
      </AlertDialogTrigger>

      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Add Campaign</AlertDialogTitle>
          <AlertDialogDescription></AlertDialogDescription>
        </AlertDialogHeader>
        <PartnerCampaignForm {...{ partnerId }} />
      </AlertDialogContent>
    </AlertDialog>
  );
};

const PartnerCampaignModal = ({ partnerId }: PartnerCampaignModalProps) => {
  return (
    <>
      <AddPartnerCampaignModal {...{ partnerId }} />
    </>
  );
};

export default PartnerCampaignModal;
