"use client";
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
import { useFormStatus } from "react-dom";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { clientSchema } from "@/schemas/client-schema";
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
import useActions from "./actions";
import { useCurrentParams } from "@/hooks";

const SubmitButton = () => {
  const { pending } = useFormStatus();
  const { currentParams, replace } = useCurrentParams();

  return (
    <AlertDialogAction
      isLoading={pending}
      onClick={() => {
        currentParams.delete("isAddClient");
        replace();
      }}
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
        currentParams.delete("isAddClient");
        replace();
      }}
    >
      Cancel
    </AlertDialogCancel>
  );
};

const AddClientForm = () => {
  const { addClientAction } = useActions();
  const form = useForm<z.infer<typeof clientSchema>>({
    resolver: zodResolver(clientSchema),
    defaultValues: {
      name: "",
      expiration: 0,
    },
  });

  return (
    <Form {...form}>
      <form className="space-y-4" action={addClientAction}>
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
          name="expiration"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Expiration</FormLabel>
              <FormControl>
                <Input placeholder="Expiration" type="number" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="apiKey"
          render={({ field }) => (
            <FormItem>
              <FormLabel>API Key</FormLabel>
              <FormControl>
                <Input readOnly disabled placeholder="API Key" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="apiSecret"
          render={({ field }) => (
            <FormItem>
              <FormLabel>API Secret</FormLabel>
              <FormControl>
                <Input readOnly disabled placeholder="API Secret" {...field} />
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

const AddClientModal = () => {
  const { currentParams } = useCurrentParams();
  return (
    <AlertDialog open={currentParams.has("isAddClient")}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Add Client</AlertDialogTitle>
          <AlertDialogDescription>
            Please fill up this form to add a client
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AddClientForm />
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default AddClientModal;
