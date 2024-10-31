"use client";
import { UserType } from "@/types/auth";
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
import { salesSchema } from "@/schemas/sales-schema";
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
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  MultiSelector,
  MultiSelectorContent,
  MultiSelectorInput,
  MultiSelectorItem,
  MultiSelectorList,
  MultiSelectorTrigger,
} from "@/components/ui/extension/multi-select";
import { useEffect, useState } from "react";
import { userDetail } from "@/services";
import useActions from "./actions";
import { Pencil } from "@phosphor-icons/react/dist/ssr";

const SubmitButton = () => {
  const { pending } = useFormStatus();

  return <AlertDialogAction isLoading={pending}>Save</AlertDialogAction>;
};

const CancelButton = () => {
  return <AlertDialogCancel>Cancel</AlertDialogCancel>;
};

const EditSalesForm = ({
  sales,
  permissions,
}: {
  sales: UserType;
  permissions: string[];
}) => {
  const [permissionsData, setPermissionsData] = useState<string[]>([]);
  const { editSalesAction } = useActions();

  const form = useForm<z.infer<typeof salesSchema>>({
    resolver: zodResolver(salesSchema),
    defaultValues: sales,
  });

  useEffect(() => {
    if (sales.permissions) {
      setPermissionsData(sales.permissions);
    }
  }, [sales]);

  return (
    <Form {...form}>
      <form
        className="space-y-4"
        action={(formData: FormData) =>
          editSalesAction(formData, permissionsData, sales.id)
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
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input placeholder="Email" type="email" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="phoneNumber"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Phone</FormLabel>
              <FormControl>
                <Input placeholder="Phone" {...field} />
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
                    <SelectValue placeholder="select status" />
                  </SelectTrigger>

                  <SelectContent>
                    <SelectGroup>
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
        {permissions && sales.permissions && (
          <FormField
            control={form.control}
            name="permissions"
            render={() => (
              <FormItem>
                <FormLabel>Permissions</FormLabel>
                <FormControl>
                  <MultiSelector
                    values={permissionsData}
                    onValuesChange={setPermissionsData}
                    loop
                    className="w-full"
                  >
                    <MultiSelectorTrigger>
                      <MultiSelectorInput placeholder="Select User Permissions" />
                    </MultiSelectorTrigger>
                    <MultiSelectorContent>
                      <MultiSelectorList>
                        {permissions.map((permission) => (
                          <MultiSelectorItem
                            key={permission}
                            value={permission}
                          >
                            {permission}
                          </MultiSelectorItem>
                        ))}
                      </MultiSelectorList>
                    </MultiSelectorContent>
                  </MultiSelector>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        )}

        <AlertDialogFooter className="mt-5">
          <CancelButton />
          <SubmitButton />
        </AlertDialogFooter>
      </form>
    </Form>
  );
};

const EditSalesModal = ({
  sales,
  permissions,
}: {
  sales: UserType;
  permissions: string[];
}) => {
  const [salesDetail, setSalesDetail] = useState<UserType>(sales);
  return (
    <AlertDialog>
      <AlertDialogTrigger>
        <Button
          size={"sm"}
          onClick={async () => {
            const response = await userDetail(sales.id);
            setSalesDetail(response.data);
          }}
        >
          <Pencil />
        </Button>
      </AlertDialogTrigger>

      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{sales.name}</AlertDialogTitle>
          <AlertDialogDescription>
            Please fill up this form to update {sales.name}
          </AlertDialogDescription>
        </AlertDialogHeader>

        <EditSalesForm sales={salesDetail} permissions={permissions} />
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default EditSalesModal;
