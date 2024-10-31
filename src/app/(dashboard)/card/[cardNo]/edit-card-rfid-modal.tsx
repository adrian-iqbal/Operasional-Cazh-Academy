"use client";
import { CardType } from "@/types/card";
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
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { rfidSchema } from "@/schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import useActions from "./actions";
import { useFormStatus } from "react-dom";
import { Pencil } from "@phosphor-icons/react/dist/ssr";

const SubmitButton = () => {
  const { pending } = useFormStatus();

  return <AlertDialogAction isLoading={pending}>Save</AlertDialogAction>;
};

const CancelButton = () => {
  return <AlertDialogCancel>Cancel</AlertDialogCancel>;
};

const EditCardRfidModal = ({ card }: { card: CardType }) => {
  const { updateRfidAction } = useActions();
  const form = useForm<z.infer<typeof rfidSchema>>({
    resolver: zodResolver(rfidSchema),
    defaultValues: {
      rfid: card.rfid,
    },
  });
  return (
    <AlertDialog>
      <AlertDialogTrigger>
        <Button size={"sm"}>
          <Pencil />
        </Button>
      </AlertDialogTrigger>

      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Edit Card RFID</AlertDialogTitle>
          <AlertDialogDescription></AlertDialogDescription>
        </AlertDialogHeader>

        <Form {...form}>
          <form
            action={(formData: FormData) =>
              updateRfidAction(formData, card.cardNo)
            }
            className="space-y-6"
          >
            <FormItem>
              <FormLabel>RFID Lama</FormLabel>
              <FormControl>
                <Input placeholder="RFID Lama" value={card.rfid} disabled />
              </FormControl>
              <FormMessage />
            </FormItem>
            <FormField
              control={form.control}
              name="rfid"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>RFID</FormLabel>
                  <FormControl>
                    <Input placeholder="RFID" {...field} />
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
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default EditCardRfidModal;
