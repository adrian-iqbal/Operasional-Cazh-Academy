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
import { Button } from "@/components/ui/button";
import { partnerProductVariantSchema } from "@/schemas";
import { PartnerProductVariant } from "@/types/partner";
import { zodResolver } from "@hookform/resolvers/zod";
import { Pencil } from "@phosphor-icons/react/dist/ssr";
import { useFormStatus } from "react-dom";
import { useForm } from "react-hook-form";
import { z } from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import useActions from "./actions";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface DetailVariantModalProps {
  variant: PartnerProductVariant;
  partnerId: string;
}

const SubmitButton = () => {
  const { pending } = useFormStatus();

  return (
    <AlertDialogAction type="submit" isLoading={pending}>
      Save
    </AlertDialogAction>
  );
};

const CancelButton = () => {
  return <AlertDialogCancel>Cancel</AlertDialogCancel>;
};

const UpdateVariantForm = ({ variant, partnerId }: DetailVariantModalProps) => {
  const { editPartnerProductVariantAction } = useActions();
  const form = useForm<z.infer<typeof partnerProductVariantSchema>>({
    resolver: zodResolver(partnerProductVariantSchema),
    defaultValues: variant,
  });

  return (
    <Form {...form}>
      <form
        className="space-y-4"
        action={(formData: FormData) =>
          editPartnerProductVariantAction(
            formData,
            partnerId,
            variant.productId,
            variant.storeId,
            variant.id
          )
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
          name="hpp"
          render={({ field }) => (
            <FormItem>
              <FormLabel>HPP</FormLabel>
              <FormControl>
                <Input placeholder="HPP" type="number" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="price"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Price</FormLabel>
              <FormControl>
                <Input placeholder="Price" type="number" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="stock"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Stock</FormLabel>
              <FormControl>
                <Input placeholder="Stock" type="number" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="unit"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Unit</FormLabel>
              <FormControl>
                <Input placeholder="Unit" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="precision"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Precision</FormLabel>
              <FormControl>
                <Input placeholder="Precision" type="number" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="status"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Status</FormLabel>
              <FormControl>
                <Select onValueChange={field.onChange} {...field}>
                  <SelectTrigger className="bg-background">
                    <SelectValue placeholder="Select Status" />
                  </SelectTrigger>

                  <SelectContent>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="inactive">Inactive</SelectItem>
                    <SelectItem value="deleted" disabled>
                      Deleted
                    </SelectItem>
                  </SelectContent>
                </Select>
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

const DetailVariantModal = ({
  variant,
  partnerId,
}: DetailVariantModalProps) => {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button size={"sm"}>
          <Pencil />
        </Button>
      </AlertDialogTrigger>

      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>
            Update Product Variant {variant.name}
          </AlertDialogTitle>
          <AlertDialogDescription>
            Please fill up this form to update variant {variant.name}
          </AlertDialogDescription>
        </AlertDialogHeader>

        <UpdateVariantForm {...{ variant, partnerId }} />
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default DetailVariantModal;
