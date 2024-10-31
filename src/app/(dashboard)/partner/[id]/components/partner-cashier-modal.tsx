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
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { addPartnerCashierSchema } from "@/schemas";
import { Input } from "@/components/ui/input";
import { useFormStatus } from "react-dom";
import { PartnerStoreType } from "@/types/partner";
import useActions from "./actions";
import { useCurrentParams } from "@/hooks";

const SubmitButton = () => {
  const { pending } = useFormStatus();
  const { currentParams, replace } = useCurrentParams();

  return (
    <AlertDialogAction
      isLoading={pending}
      onClick={() => {
        if (currentParams.has("selectedCashier")) {
          currentParams.delete("selectedCashier");
        }

        if (currentParams.has("isAddCashier")) {
          currentParams.delete("isAddCashier");
        }
        replace();
      }}
    >
      Save
    </AlertDialogAction>
  );
};

const CancelButton = () => {
  const { currentParams, replace } = useCurrentParams();

  const onCancel = () => {
    if (currentParams.has("selectedCashier")) {
      currentParams.delete("selectedCashier");
    }

    if (currentParams.has("isAddCashier")) {
      currentParams.delete("isAddCashier");
    }
    replace();
  };
  return <AlertDialogCancel onClick={onCancel}>Cancel</AlertDialogCancel>;
};

const PartnerCashierForm = ({
  storeListData,
  partnerId,
}: {
  storeListData: PartnerStoreType[];
  partnerId: string;
}) => {
  const { addPartnerCashierAction } = useActions();
  const form = useForm<z.infer<typeof addPartnerCashierSchema>>({
    resolver: zodResolver(addPartnerCashierSchema),
    defaultValues: {
      name: "",
      email: "",
    },
  });

  return (
    <Form {...form}>
      <form
        action={(formData: FormData) => {
          addPartnerCashierAction(formData, partnerId);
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
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input placeholder="Email Address" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="store"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Store</FormLabel>
              <FormControl>
                <Select {...field}>
                  <SelectTrigger className="bg-background">
                    <SelectValue placeholder="Select a store" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectLabel>Store</SelectLabel>
                      {storeListData.map((store: PartnerStoreType) => (
                        <SelectItem key={store.id} value={store.id}>
                          {store.name}
                        </SelectItem>
                      ))}
                    </SelectGroup>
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

const AddPartnerCashierModal = ({
  storeListData,
  partnerId,
}: {
  storeListData: PartnerStoreType[];
  partnerId: string;
}) => {
  const { currentParams } = useCurrentParams();
  return (
    <AlertDialog open={currentParams.has("isAddCashier")}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Add Cashier</AlertDialogTitle>
          <AlertDialogDescription></AlertDialogDescription>
        </AlertDialogHeader>

        <PartnerCashierForm {...{ storeListData, partnerId }} />
      </AlertDialogContent>
    </AlertDialog>
  );
};

const DeletePartnerCashierModal = ({ partnerId }: { partnerId: string }) => {
  const { currentParams } = useCurrentParams();
  const { deletePartnerCashierAction } = useActions();
  const form = useForm<z.infer<typeof addPartnerCashierSchema>>({
    resolver: zodResolver(addPartnerCashierSchema),
    defaultValues: {
      name: "",
      email: "",
    },
  });

  return (
    <AlertDialog open={currentParams.has("selectedCashier")}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle className="text-destructive">
            Delete Cashier
          </AlertDialogTitle>
          <AlertDialogDescription>
            Are you sure you want to delete this cashier?
          </AlertDialogDescription>
        </AlertDialogHeader>

        <Form {...form}>
          <form
            action={() => {
              deletePartnerCashierAction(
                partnerId,
                currentParams.get("selectedCashier") as string
              );
            }}
            className="space-y-6"
          >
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

const PartnerCashierModal = ({
  partnerId,
  storeListData,
}: {
  partnerId: string;
  storeListData: PartnerStoreType[];
}) => {
  return (
    <>
      <AddPartnerCashierModal {...{ partnerId, storeListData }} />
      <DeletePartnerCashierModal {...{ partnerId }} />
    </>
  );
};

export default PartnerCashierModal;
