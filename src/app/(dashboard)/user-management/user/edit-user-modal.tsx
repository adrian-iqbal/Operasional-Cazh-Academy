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
import {
  Form,
  FormControl,
  FormItem,
  FormField,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { userSchema } from "@/schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectTrigger,
  SelectValue,
  SelectItem,
} from "@/components/ui/select";
import {
  MultiSelector,
  MultiSelectorContent,
  MultiSelectorInput,
  MultiSelectorItem,
  MultiSelectorList,
  MultiSelectorTrigger,
} from "@/components/ui/extension/multi-select";
import { UserType } from "@/types/auth";
import { PartnerDataType, PartnerStoreType } from "@/types/partner";
import { useCurrentParams } from "@/hooks";
import { useFormStatus } from "react-dom";
import { useState } from "react";
import useActions from "./actions";
import { Switch } from "@/components/ui/switch";

interface EditUserModalProps {
  user: UserType;
  partners: PartnerDataType[];
  stores: PartnerStoreType[] | null;
  permissions: string[];
}

const SubmitButton = () => {
  const { pending } = useFormStatus();
  const { currentParams, replace } = useCurrentParams();

  return (
    <AlertDialogAction
      isLoading={pending}
      onClick={() => {
        currentParams.delete("selectedUser");
        currentParams.delete("allowedPartner");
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
        currentParams.delete("selectedUser");
        currentParams.delete("allowedPartner");
        replace();
      }}
    >
      Cancel
    </AlertDialogCancel>
  );
};

const EditUserForm = ({
  user,
  partners,
  stores,
  permissions,
}: EditUserModalProps) => {
  const { currentParams, replace } = useCurrentParams();
  const { editUserAction } = useActions();
  const [permissionsData, setPermissionsData] = useState<string[]>(permissions);

  const form = useForm<z.infer<typeof userSchema>>({
    resolver: zodResolver(userSchema),
    defaultValues: {
      name: user.name,
      email: user.email,
      phoneNumber: user.phoneNumber,
      status: user.status,
      allowedPartners: user.allowedPartners[0],
      allowedStores: user.allowedStores[0],
      showBalanceUser: user.showBalance,
      permissions: user.permissions,
    },
  });

  return (
    <Form {...form}>
      <form
        className="space-y-4"
        action={(formData: FormData) =>
          editUserAction(formData, permissionsData, user.id)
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
                <Input placeholder="Phone" type="number" {...field} />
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
                  <SelectTrigger className="bg-inherit">
                    <SelectValue placeholder={"Select status"} />
                  </SelectTrigger>

                  <SelectContent>
                    <SelectItem value={"active"}>Active</SelectItem>
                    <SelectItem value={"inactive"}>Inactive</SelectItem>
                  </SelectContent>
                </Select>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="allowedPartners"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Allowed Partner</FormLabel>
              <FormControl>
                <Select
                  onValueChange={(value) => {
                    currentParams.set(
                      "allowedPartner",
                      value == "not set" ? "" : value
                    );
                    field.onChange(value);

                    form.setValue("allowedStores", "not set");
                    replace();
                  }}
                  value={field.value ?? "not set"}
                  name={field.name}
                >
                  <SelectTrigger className="bg-inherit">
                    <SelectValue placeholder={"Select partner"} />
                  </SelectTrigger>

                  <SelectContent>
                    <SelectItem value={"not set"}>Not Set</SelectItem>
                    {partners &&
                      partners.map((partner) => (
                        <SelectItem key={partner.id} value={partner.id}>
                          {partner.name}
                        </SelectItem>
                      ))}
                  </SelectContent>
                </Select>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="allowedStores"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Allowed Store</FormLabel>
              <FormControl>
                <Select
                  onValueChange={field.onChange}
                  value={field.value ?? "not set"}
                  disabled={!stores || stores.length === 0}
                  name={field.name}
                >
                  <SelectTrigger className="bg-inherit">
                    <SelectValue placeholder={"Select partner"} />
                  </SelectTrigger>

                  <SelectContent>
                    <SelectItem value="not set" disabled>
                      Not Set
                    </SelectItem>
                    {stores?.length &&
                      stores.map((store) => (
                        <SelectItem key={store.id} value={store.id}>
                          {store.name}
                        </SelectItem>
                      ))}
                  </SelectContent>
                </Select>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="showBalanceUser"
          render={({ field }) => (
            <FormItem className="flex justify-between items-center">
              <FormLabel>Show Balance User</FormLabel>

              <FormControl>
                <Switch
                  onCheckedChange={field.onChange}
                  checked={field.value}
                  name={field.name}
                />
              </FormControl>
            </FormItem>
          )}
        />

        {permissions && (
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

        <AlertDialogFooter>
          <CancelButton />
          <SubmitButton />
        </AlertDialogFooter>
      </form>
    </Form>
  );
};

const EditUserModal = ({
  user,
  partners,
  stores,
  permissions,
}: EditUserModalProps) => {
  const { currentParams, replace } = useCurrentParams();

  if (user.allowedPartners.length) {
    currentParams.set("allowedPartner", user.allowedPartners[0]);
    replace();
  }
  return (
    <AlertDialog open={currentParams.has("selectedUser")}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{user.name}</AlertDialogTitle>
          <AlertDialogDescription>
            Please fill up this form to edit {user.name}
          </AlertDialogDescription>
        </AlertDialogHeader>

        <EditUserForm {...{ user, partners, stores, permissions }} />
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default EditUserModal;
