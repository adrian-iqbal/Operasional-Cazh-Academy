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
import { addPartnerProductCategorySchema } from "@/schemas";
import { zodResolver } from "@hookform/resolvers/zod";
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
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { useFormStatus } from "react-dom";
import { useCurrentParams } from "@/hooks";
import { PartnerProductCategoryByIdType } from "@/types/partner";
import useActions from "./actions";

type PartnerProductCategoryProps = {
  detailProductCategory?: PartnerProductCategoryByIdType;
  partnerId: string;
};

const SubmitButton = () => {
  const { pending } = useFormStatus();
  const { currentParams, replace } = useCurrentParams();

  const onSubmit = () => {
    if (currentParams.has("selectedProductCategory")) {
      currentParams.delete("selectedProductCategory");
    }
    replace();
  };

  return (
    <AlertDialogAction isLoading={pending} onClick={onSubmit}>
      Save
    </AlertDialogAction>
  );
};

const CancelButton = () => {
  const { currentParams, replace } = useCurrentParams();

  const onCancel = () => {
    if (currentParams.has("selectedProductCategory")) {
      currentParams.delete("selectedProductCategory");
    }

    replace();
  };
  return <AlertDialogCancel onClick={onCancel}>Cancel</AlertDialogCancel>;
};

const PartnerProductCategoryForm = ({
  partnerId,
  detailProductCategory,
}: PartnerProductCategoryProps) => {
  const { addPartnerProductCategoryAction, editPartnerProductCategoryAction } =
    useActions();
  const form = useForm<z.infer<typeof addPartnerProductCategorySchema>>({
    resolver: zodResolver(addPartnerProductCategorySchema),
    defaultValues: {
      name: detailProductCategory?.name ?? "",
      status: detailProductCategory?.status ?? "active",
    },
  });

  return (
    <Form {...form}>
      <form
        action={(formData: FormData) => {
          if (detailProductCategory) {
            editPartnerProductCategoryAction(
              partnerId,
              detailProductCategory.id,
              formData
            );
          } else {
            addPartnerProductCategoryAction(formData, partnerId);
          }
        }}
        className="space-y-6"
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

        {/* Status Form Field  */}

        {detailProductCategory && (
          <FormField
            control={form.control}
            name="status"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Status</FormLabel>
                <FormControl>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                    name="status"
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="select a status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        <SelectLabel>Status</SelectLabel>
                        <SelectItem value="active">Active</SelectItem>
                        <SelectItem value="inactive">Inactive</SelectItem>
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        )}

        <AlertDialogFooter>
          <CancelButton />
          <SubmitButton />
        </AlertDialogFooter>
      </form>
    </Form>
  );
};

const AddPartnerCategoryModal = ({ partnerId }: { partnerId: string }) => {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button>Add Product Category</Button>
      </AlertDialogTrigger>

      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Add Product Category</AlertDialogTitle>
          <AlertDialogDescription></AlertDialogDescription>
        </AlertDialogHeader>

        <PartnerProductCategoryForm {...{ partnerId }} />
      </AlertDialogContent>
    </AlertDialog>
  );
};

const DetailPartnerCategoryModal = ({
  partnerId,
  detailProductCategory,
}: PartnerProductCategoryProps) => {
  const { currentParams } = useCurrentParams();
  return (
    <AlertDialog open={currentParams.has("selectedProductCategory")}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Detail Product Category</AlertDialogTitle>
          <AlertDialogDescription></AlertDialogDescription>
        </AlertDialogHeader>

        <PartnerProductCategoryForm {...{ partnerId, detailProductCategory }} />
      </AlertDialogContent>
    </AlertDialog>
  );
};

const PartnerProductCategoryModal = ({
  detailProductCategory,
  partnerId,
}: PartnerProductCategoryProps) => {
  return (
    <>
      <AddPartnerCategoryModal {...{ partnerId }} />
      <DetailPartnerCategoryModal {...{ partnerId, detailProductCategory }} />
    </>
  );
};

export default PartnerProductCategoryModal;
