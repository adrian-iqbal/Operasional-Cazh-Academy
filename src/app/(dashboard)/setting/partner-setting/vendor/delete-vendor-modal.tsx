import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { VendorType } from "@/types/payment-setting";
import { Button } from "@/components/ui/button";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useFormStatus } from "react-dom";
import { Switch } from "@/components/ui/switch";
import useActions from "./actions";
import { Trash } from "@phosphor-icons/react/dist/ssr";

interface DeleteVendorModalProps {
  vendor: VendorType;
}

const SubmitButton = () => {
  const { pending } = useFormStatus();
  return (
    <AlertDialogAction isLoading={pending} variant="destructive">
      Delete
    </AlertDialogAction>
  );
};

const CancelButton = () => {
  return <AlertDialogCancel>Cancel</AlertDialogCancel>;
};

const DeleteVendorForm = ({ vendor }: DeleteVendorModalProps) => {
  const { deletePartnerListVendor } = useActions();
  const deleteVendorSchema = z.object({
    name: z.string({ required_error: "Name is required" }),
    forceDelete: z.boolean().optional(),
  });
  const form = useForm<z.infer<typeof deleteVendorSchema>>({
    resolver: zodResolver(deleteVendorSchema),
    defaultValues: {
      name: "",
      forceDelete: false,
    },
  });

  return (
    <Form {...form}>
      <form
        className="space-y-4"
        action={(formData: FormData) =>
          deletePartnerListVendor(formData, vendor.id)
        }
      >
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Type Vendor Name for Confirmation</FormLabel>
              <FormControl>
                <Input
                  placeholder={vendor.name}
                  {...field}
                  className={`${
                    form.getValues("name") !== vendor.name
                      ? "border border-red-500"
                      : ""
                  }`}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="forceDelete"
          render={({ field }) => (
            <FormItem className="flex gap-2 items-center">
              <FormLabel>Force Delete</FormLabel>
              <FormControl>
                <Switch
                  onCheckedChange={field.onChange}
                  checked={field.value}
                  name="forceDelete"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <AlertDialogFooter>
          <CancelButton />
          <SubmitButton />
        </AlertDialogFooter>
      </form>
    </Form>
  );
};

const DeleteVendorModal = ({ vendor }: DeleteVendorModalProps) => {
  return (
    <AlertDialog>
      <AlertDialogTrigger>
        <Button size={"sm"} variant={"destructive"}>
          <Trash />
        </Button>
      </AlertDialogTrigger>

      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle className="text-red-500">
            Delete {vendor.name}
          </AlertDialogTitle>
          <AlertDialogDescription>
            Are you sure want to delete {vendor.name}?
          </AlertDialogDescription>
        </AlertDialogHeader>

        <DeleteVendorForm vendor={vendor} />
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default DeleteVendorModal;
