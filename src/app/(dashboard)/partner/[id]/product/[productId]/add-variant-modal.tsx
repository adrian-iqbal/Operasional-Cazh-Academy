import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useCurrentParams } from "@/hooks";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useFormStatus } from "react-dom";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { partnerProductVariantSchema } from "@/schemas";
import { Input } from "@/components/ui/input";
import useActions from "./actions";

interface AddVariantModalProps {
  partnerId: string;
  productId: string;
  storeId: string;
}

const SubmitButton = () => {
  const { pending } = useFormStatus();
  const { currentParams, replace } = useCurrentParams();

  return (
    <AlertDialogAction
      type="submit"
      onClick={() => {
        currentParams.delete("isAddVariant");
        replace();
      }}
      isLoading={pending}
    >
      Save
    </AlertDialogAction>
  );
};

const CancelButton = () => {
  const { currentParams, replace } = useCurrentParams();
  return (
    <AlertDialogCancel
      onClick={() => {
        currentParams.delete("isAddVariant");
        replace();
      }}
    >
      Cancel
    </AlertDialogCancel>
  );
};

const AddVariantForm = ({
  partnerId,
  productId,
  storeId,
}: AddVariantModalProps) => {
  const { addPartnerProductVariantAction } = useActions();
  const form = useForm<z.infer<typeof partnerProductVariantSchema>>({
    resolver: zodResolver(partnerProductVariantSchema),
    defaultValues: {
      name: "",
      hpp: 0,
      price: 0,
      stock: 0,
      unit: "",
      precision: 0,
      status: "active",
    },
  });

  return (
    <Form {...form}>
      <form
        className="space-y-4"
        action={(formData: FormData) =>
          addPartnerProductVariantAction(
            formData,
            partnerId,
            productId,
            storeId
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

const AddVariantModal = ({
  partnerId,
  productId,
  storeId,
}: AddVariantModalProps) => {
  const { currentParams } = useCurrentParams();
  return (
    <AlertDialog open={currentParams.has("isAddVariant")}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Add Product Variant</AlertDialogTitle>
          <AlertDialogDescription>
            Please fill up this form to add product variant
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AddVariantForm {...{ partnerId, productId, storeId }} />
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default AddVariantModal;
