import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { addPartnerStoreSchema } from '@/schemas';
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { useFormStatus } from 'react-dom';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
  SelectGroup,
} from '@/components/ui/select';
import { PartnerCategoryStoreType } from '../../partner';
import useActions from './actions';
import { useCurrentParams } from '@/hooks';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

interface PartnerStoreModalProps {
  partnerId: string;
  storeData: DetailStore;
  categoryStore: PartnerCategoryStoreType[];
}

interface DetailStore {
  id: string;
  name: string;
  address: string;
  phone: string;
  pic: string;
  picPhone: string;
  category: string;
  isRetailStore: boolean;
  enablePpob: boolean;
  roundType: string;
  round: number;
  enableTaxStore: boolean;
  enableDailyLimit: boolean;
  taxStoreName: string;
  taxStorePercent: number;
  footerPrinter: string[];
  status: string;
}

interface PartnerStoreFormProps {
  categoryStore: PartnerCategoryStoreType[];
  partnerId: string;
  detailStore?: DetailStore;
}

const SubmitButton = () => {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" disabled={pending}>
      Save
    </Button>
  );
};

const CancelButton = () => {
  const { currentParams, replace } = useCurrentParams();
  const router = useRouter();

  const handleClose = () => {
    if (currentParams.has('selectedStore')) {
      currentParams.delete('selectedStore');
    }
    if (currentParams.has('isAddStore')) {
      currentParams.delete('isAddStore');
    }
    replace();
    router.refresh();
  };

  return <AlertDialogCancel onClick={handleClose}>Cancel</AlertDialogCancel>;
};

const PartnerStoreForm: React.FC<PartnerStoreFormProps> = ({
  categoryStore,
  partnerId,
  detailStore,
}) => {
  const { addPartnerStoreAction, editPartnerStoreAction } = useActions();
  const [footerPrinters, setFooterPrinters] = useState<string[]>(
    detailStore?.footerPrinter ?? [''],
  );

  useEffect(() => {
    setFooterPrinters(detailStore?.footerPrinter ?? ['']);
  }, [detailStore]);

  const form = useForm<z.infer<typeof addPartnerStoreSchema>>({
    resolver: zodResolver(addPartnerStoreSchema),
    defaultValues: {
      name: detailStore?.name ?? '',
      address: detailStore?.address ?? '',
      phone: detailStore?.phone ?? '',
      pic: detailStore?.pic ?? '',
      picPhone: detailStore?.picPhone ?? '',
      category: detailStore?.category ?? '',
      isRetailStore: detailStore?.isRetailStore ?? false,
      enablePpob: detailStore?.enablePpob ?? false,
      roundType: detailStore?.roundType ?? '',
      round: Number(detailStore?.round) ?? 0,
      enableTaxStore: detailStore?.enableTaxStore ?? false,
      enableDailyLimit: detailStore?.enableDailyLimit ?? false,
      taxStoreName: detailStore?.taxStoreName ?? '',
      taxStorePercent: Number(detailStore?.taxStorePercent) ?? 0,
      footerPrinter: footerPrinters.join(','),
      status: detailStore?.status ?? 'active',
    },
  });

  return (
    <Form {...form}>
      <form
        action={(formData: FormData) => {
          // check if there's any detail store data
          if (detailStore) {
            // if there is, call editPartnerStoreAction
            editPartnerStoreAction(formData, partnerId, detailStore.id);
          } else {
            // if there isn't, call addPartnerStoreAction
            addPartnerStoreAction(formData, partnerId);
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
        <FormField
          control={form.control}
          name="address"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Address</FormLabel>
              <FormControl>
                <Input placeholder="Address" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="phone"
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
          name="pic"
          render={({ field }) => (
            <FormItem>
              <FormLabel>PIC</FormLabel>
              <FormControl>
                <Input placeholder="PIC" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="picPhone"
          render={({ field }) => (
            <FormItem>
              <FormLabel>PIC Phone</FormLabel>
              <FormControl>
                <Input placeholder="PIC Phone" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="category"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Category</FormLabel>
              <FormControl>
                <Select
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                  name="category"
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select a category store" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectLabel>Category Store</SelectLabel>
                      {categoryStore.map((item) => (
                        <SelectItem key={item.id} value={item.name}>
                          {item.name}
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

        {/* Additional field for detail store form */}

        {detailStore && (
          <>
            <FormField
              control={form.control}
              name="isRetailStore"
              render={({ field }) => (
                <FormItem className="flex gap-4 items-center">
                  <FormLabel>Retail Store</FormLabel>
                  <FormControl>
                    <Switch
                      name={field.name}
                      checked={field.value}
                      onCheckedChange={field.onChange}
                      onBlur={field.onBlur}
                      ref={field.ref}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="enablePpob"
              render={({ field }) => (
                <FormItem className="flex gap-4 items-center">
                  <FormLabel>Enable PPOB</FormLabel>
                  <FormControl>
                    <Switch
                      name={field.name}
                      checked={field.value}
                      onCheckedChange={field.onChange}
                      onBlur={field.onBlur}
                      ref={field.ref}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="roundType"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Round Type</FormLabel>
                  <FormControl>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                      name="roundType"
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Select a round type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          <SelectLabel>Round Type</SelectLabel>
                          <SelectItem value="ROUND">Average</SelectItem>
                          <SelectItem value="UP">Up</SelectItem>
                          <SelectItem value="DOWN">Down</SelectItem>
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="round"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Round Order</FormLabel>
                  <FormControl>
                    <Input placeholder="Round" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="enableTaxStore"
              render={({ field }) => (
                <FormItem className="flex gap-4 items-center">
                  <FormLabel>Enable Tax Store</FormLabel>
                  <FormControl>
                    <Switch
                      name={field.name}
                      checked={field.value}
                      onCheckedChange={field.onChange}
                      onBlur={field.onBlur}
                      ref={field.ref}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="enableDailyLimit"
              render={({ field }) => (
                <FormItem className="flex gap-4 items-center">
                  <FormLabel>Enable Daily Limit</FormLabel>
                  <FormControl>
                    <Switch
                      name={field.name}
                      checked={field.value}
                      onCheckedChange={field.onChange}
                      onBlur={field.onBlur}
                      ref={field.ref}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="taxStoreName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Tax Store Name</FormLabel>
                  <FormControl>
                    <Input placeholder="Tax Store Name" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="taxStorePercent"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Tax Store Percent</FormLabel>
                  <FormControl>
                    <Input placeholder="Tax Store Percent" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="flex flex-col gap-2">
              <Label>Footer Printers</Label>

              {footerPrinters &&
                footerPrinters.map((_, index) => (
                  <div className="flex gap-2">
                    <Input
                      key={index}
                      placeholder="Footer Printer"
                      onChange={({ target }) => {
                        const newFooterPrinters = [...footerPrinters];
                        newFooterPrinters[index] = target.value;
                        setFooterPrinters(newFooterPrinters);
                      }}
                    />

                    <Button
                      variant={'destructive'}
                      type="button"
                      onClick={() => {
                        const newFooterPrinters = [...footerPrinters];
                        newFooterPrinters.splice(index, 1);
                        setFooterPrinters(newFooterPrinters);
                      }}
                    >
                      Delete
                    </Button>
                  </div>
                ))}

              {/* use this hidden field for passing footerPrinters state to form action */}

              <FormField
                control={form.control}
                name="footerPrinter"
                render={({ field }) => (
                  <FormItem className="hidden">
                    <FormLabel>Footer Printer</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Footer Printer"
                        name="footerPrinter"
                        onChange={field.onChange}
                        value={footerPrinters.join(',')}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button
                type="button"
                onClick={() => {
                  setFooterPrinters([...footerPrinters, '']);
                }}
              >
                Add Footer Printer
              </Button>
            </div>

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
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Select a status" />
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
          </>
        )}

        <AlertDialogFooter>
          <CancelButton />
          <SubmitButton />
        </AlertDialogFooter>
      </form>
    </Form>
  );
};

const AddPartnerStoreModal = ({
  categoryStore,
  partnerId,
}: PartnerStoreFormProps) => {
  return (
    <AlertDialog>
      <AlertDialogTrigger>
        <Button>Add Store</Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Add Store</AlertDialogTitle>
          <AlertDialogDescription></AlertDialogDescription>
        </AlertDialogHeader>
        <PartnerStoreForm {...{ categoryStore, partnerId }} />
      </AlertDialogContent>
    </AlertDialog>
  );
};

const DetailPartnerStoreModal = ({
  storeData,
  categoryStore,
  partnerId,
}: {
  storeData: DetailStore;
  categoryStore: PartnerCategoryStoreType[];
  partnerId: string;
}) => {
  return (
    <AlertDialog open={storeData ? true : false}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Detail Store</AlertDialogTitle>
          <AlertDialogDescription></AlertDialogDescription>
        </AlertDialogHeader>

        <PartnerStoreForm
          {...{ categoryStore, partnerId, detailStore: storeData }}
        />
      </AlertDialogContent>
    </AlertDialog>
  );
};

const PartnerStoreModal = ({
  categoryStore,
  partnerId,
  storeData,
}: PartnerStoreModalProps) => {
  return (
    <>
      <AddPartnerStoreModal {...{ categoryStore, partnerId }} />
      <DetailPartnerStoreModal {...{ storeData, categoryStore, partnerId }} />
    </>
  );
};

export default PartnerStoreModal;
