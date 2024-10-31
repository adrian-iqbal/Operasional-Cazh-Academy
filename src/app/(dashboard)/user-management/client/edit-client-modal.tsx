import { ClientType } from "@/types/client";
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
import { Pencil } from "@phosphor-icons/react/dist/ssr";

const SubmitButton = () => {
  const { pending } = useFormStatus();

  return <AlertDialogAction isLoading={pending}>Save</AlertDialogAction>;
};

const CancelButton = () => {
  return <AlertDialogCancel>Cancel</AlertDialogCancel>;
};

const EditClientForm = ({ client }: { client: ClientType }) => {
  const { editClientAction } = useActions();
  const form = useForm<z.infer<typeof clientSchema>>({
    resolver: zodResolver(clientSchema),
    defaultValues: client,
  });

  return (
    <Form {...form}>
      <form
        className="space-y-4"
        action={(formData: FormData) => editClientAction(formData, client._id)}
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

const EditClientModal = ({ client }: { client: ClientType }) => {
  return (
    <AlertDialog>
      <AlertDialogTrigger>
        <Button size={"sm"}>
          <Pencil />
        </Button>
      </AlertDialogTrigger>

      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{client.name}</AlertDialogTitle>
          <AlertDialogDescription>
            Please fill up this form to update {client.name}
          </AlertDialogDescription>
        </AlertDialogHeader>

        <EditClientForm {...{ client }} />
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default EditClientModal;
