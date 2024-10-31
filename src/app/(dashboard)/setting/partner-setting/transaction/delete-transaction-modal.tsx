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
import { TransactionType } from "@/types/payment-setting";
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
import useActions from "./actions";
import { Switch } from "@/components/ui/switch";
import { Trash } from "@phosphor-icons/react/dist/ssr";

interface DeleteTransactionModalProps {
  transaction: TransactionType;
}

const SubmitButton = () => {
  const { pending } = useFormStatus();
  return (
    <AlertDialogAction variant="destructive" isLoading={pending}>
      Delete
    </AlertDialogAction>
  );
};

const CancelButton = () => {
  return <AlertDialogCancel>Cancel</AlertDialogCancel>;
};

const DeleteTransactionForm = ({
  transaction,
}: DeleteTransactionModalProps) => {
  const { deletePartnerListTransactionAction } = useActions();
  const deletePaymentMethodSchema = z.object({
    name: z.string({ required_error: "Name is required" }),
    forceDelete: z.boolean().optional(),
  });
  const form = useForm<z.infer<typeof deletePaymentMethodSchema>>({
    resolver: zodResolver(deletePaymentMethodSchema),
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
          deletePartnerListTransactionAction(formData, transaction.id)
        }
      >
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Type YAKIN for Confirmation</FormLabel>
              <FormControl>
                <Input
                  placeholder={"YAKIN"}
                  {...field}
                  className={`${
                    form.getValues("name") !== "YAKIN"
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

const DeleteTransactionModal = ({
  transaction,
}: DeleteTransactionModalProps) => {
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
            Delete Transaction {transaction.id.toUpperCase()}
          </AlertDialogTitle>
          <AlertDialogDescription>
            Are you sure want to delete transaction{" "}
            {transaction.id.toUpperCase()}?
          </AlertDialogDescription>
        </AlertDialogHeader>

        <DeleteTransactionForm transaction={transaction} />
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default DeleteTransactionModal;
