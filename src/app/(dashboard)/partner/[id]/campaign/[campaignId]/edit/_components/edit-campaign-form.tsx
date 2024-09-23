'use client';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
  FormLabel,
} from '@/components/ui/form';
import { partnerCampaignSchema } from '@/schemas';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, UseFormReturn } from 'react-hook-form';
import {
  PartnerCampaignByIdType,
  PartnerDataType,
} from '@/app/(dashboard)/partner/partner';
import { useState, useEffect } from 'react';
import { Input } from '@/components/ui/input';
import FileUploadDropzone from '@/components/ui/file-upload-dropzone';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import DropdownPartnerList from '../../info/_components/dropdown-partner-list';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { useFormStatus } from 'react-dom';
import Link from 'next/link';
import useActions from './actions';

interface EditCampaignFormProps {
  campaignData: PartnerCampaignByIdType;
  partnerListData: PartnerDataType[];
  partnerId: string;
}

const SubmitButton = () => {
  const { pending } = useFormStatus();
  return <Button isLoading={pending}>Save</Button>;
};

const CancelButton = ({
  id,
  campaignId,
}: {
  id: string;
  campaignId: number;
}) => {
  return (
    <Link href={`/partner/${id}/campaign/${campaignId}`}>
      <Button variant={'outline'}>Cancel</Button>
    </Link>
  );
};

const MainCampaignSection = ({
  form,
  campaignData,
  setImage,
}: {
  form: UseFormReturn<z.infer<typeof partnerCampaignSchema>>;
  campaignData: PartnerCampaignByIdType;
  setImage: (image: string) => void;
}) => {
  return (
    <div className="laptop:w-1/2 mobileS:w-full p-2">
      <Card className="h-full">
        <CardHeader>
          <CardTitle>Edit Campaign Form</CardTitle>
          <CardDescription>
            Please fill up this form to edit the partner
          </CardDescription>
        </CardHeader>

        <CardContent>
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
            name="image"
            render={() => (
              <FormItem>
                <FormLabel>Image</FormLabel>
                <FormControl>
                  <FileUploadDropzone
                    folder="partner"
                    onUploadedFile={(urls: string[]) => setImage(urls[0])}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="defaultWallet"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Wallet</FormLabel>
                <FormControl>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                    name="defaultWallet"
                  >
                    <SelectTrigger className="bg-background">
                      <SelectValue placeholder="select wallet" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        <SelectLabel>Wallets</SelectLabel>
                        {campaignData.CampaignWallets.map(
                          (wallet: { id: string; name: string }) => (
                            <SelectItem key={wallet.id} value={wallet.id}>
                              {wallet.name}
                            </SelectItem>
                          ),
                        )}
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
                    <SelectTrigger className="bg-background">
                      <SelectValue placeholder="select wallet" />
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
        </CardContent>
      </Card>
    </div>
  );
};

const ApplicationMenuSection = ({
  menus,
  setMenus,
}: {
  menus: { label: string; status: boolean }[];
  setMenus: (menu: { label: string; status: boolean }[]) => void;
}) => {
  return (
    <div className="laptop:w-1/2 mobileS:w-full p-2">
      <Card className="h-full">
        <CardHeader>
          <CardTitle>Application Menu</CardTitle>
          <CardDescription>
            Please select the application menu&apos;s
          </CardDescription>
        </CardHeader>

        <CardContent>
          <div>
            <span className="text-sm">Application Menu</span>

            <div className="flex flex-wrap">
              {menus.map((menu: { label: string; status: boolean }) => (
                <div
                  key={menu.label}
                  className="flex gap-2 my-1 laptop:w-1/3 mobileS:w-1/2"
                >
                  <Checkbox
                    id={menu.label}
                    checked={menu.status}
                    onCheckedChange={(checked: boolean) => {
                      const updatedMenus = menus.map((m) =>
                        m.label === menu.label
                          ? { label: m.label, status: checked }
                          : m,
                      );
                      setMenus(updatedMenus);
                    }}
                  />

                  <Label htmlFor={menu.label}>{menu.label}</Label>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

const AllowedPartnerSection = ({
  partnerListData,
  topupPartnerIds,
  redeemPartnerIds,
  setTopupPartnerIds,
  setRedeemPartnerIds,
  partnerId,
  campaignId,
}: {
  partnerListData: PartnerDataType[];
  topupPartnerIds: string[];
  redeemPartnerIds: string[];
  setTopupPartnerIds: (ids: string[]) => void;
  setRedeemPartnerIds: (ids: string[]) => void;
  partnerId: string;
  campaignId: number;
}) => {
  const handleSelectTopupPartnerId = (id: string, index: number) => {
    const updatedPartnerIds = [...topupPartnerIds];
    updatedPartnerIds[index] = id;
    setTopupPartnerIds(updatedPartnerIds);
  };

  const handleDeleteTopupPartnerId = () => {
    const updatedPartnerIds = [...topupPartnerIds];
    updatedPartnerIds.splice(topupPartnerIds.length - 1, 1);
    setTopupPartnerIds(updatedPartnerIds);
  };

  const handleAddTopupPartnerId = () => {
    setTopupPartnerIds([...topupPartnerIds, '']);
  };

  const handleDeleteRedeemPartnerId = () => {
    const updatedPartnerIds = [...redeemPartnerIds];
    updatedPartnerIds.splice(redeemPartnerIds.length - 1, 1);
    setRedeemPartnerIds(updatedPartnerIds);
  };

  const handleAddRedeemPartnerId = () => {
    setRedeemPartnerIds([...redeemPartnerIds, '']);
  };

  const handleSelectRedeemPartnerId = (id: string, index: number) => {
    const updatedPartnerIds = [...redeemPartnerIds];
    updatedPartnerIds[index] = id;
    setRedeemPartnerIds(updatedPartnerIds);
  };

  return (
    <div className="w-full p-2 h-full">
      <Card>
        <CardHeader>
          <CardTitle>Allowed Partners</CardTitle>
          <CardDescription>Please select the allowed partners</CardDescription>
        </CardHeader>

        <CardContent>
          {partnerListData && (
            <div className="my-4">
              <span className="text-sm">Allowed Topup Partners</span>
              {topupPartnerIds.map((partnerId: string, index: number) => (
                <DropdownPartnerList
                  key={partnerId}
                  partnerListData={partnerListData}
                  partnerId={partnerId}
                  index={index}
                  handleSelectPartnerId={handleSelectTopupPartnerId}
                />
              ))}

              <div className="flex flex-row items-center justify-end gap-2 mt-2">
                {!!topupPartnerIds.length && (
                  <Button
                    type="button"
                    variant={'destructive'}
                    onClick={handleDeleteTopupPartnerId}
                  >
                    Delete
                  </Button>
                )}
                <Button type="button" onClick={handleAddTopupPartnerId}>
                  Add
                </Button>
              </div>
            </div>
          )}

          {partnerListData && (
            <div className="my-4">
              <span className="text-sm">Allowed Redeem Partners</span>
              {redeemPartnerIds.map((partnerId: string, index: number) => (
                <DropdownPartnerList
                  key={partnerId}
                  partnerListData={partnerListData}
                  partnerId={partnerId}
                  index={index}
                  handleSelectPartnerId={handleSelectRedeemPartnerId}
                />
              ))}

              <div className="flex flex-row items-center justify-end gap-2 mt-2">
                {!!redeemPartnerIds.length && (
                  <Button
                    type="button"
                    variant={'destructive'}
                    onClick={handleDeleteRedeemPartnerId}
                  >
                    Delete
                  </Button>
                )}
                <Button type="button" onClick={handleAddRedeemPartnerId}>
                  Add
                </Button>
              </div>
            </div>
          )}

          <div className="flex flex-row items-center justify-end gap-2 mt-2">
            <CancelButton id={partnerId} campaignId={campaignId} />
            <SubmitButton />
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

const EditCampaignForm = ({
  campaignData,
  partnerListData,
  partnerId,
}: EditCampaignFormProps) => {
  const { editPartnerCampaignAction } = useActions();
  const [topupPartnerIds, setTopupPartnerIds] = useState<string[]>([]);
  const [redeemPartnerIds, setRedeemPartnerIds] = useState<string[]>([]);
  const [menus, setMenus] = useState<{ label: string; status: boolean }[]>(
    campaignData?.menu ?? [],
  );
  const [image, setImage] = useState<string>(campaignData.image);

  useEffect(() => {
    if (campaignData?.allowTopupPartners) {
      setTopupPartnerIds(campaignData?.allowTopupPartners);
    }
  }, [campaignData?.allowTopupPartners]);

  useEffect(() => {
    if (campaignData?.allowRedeemPartners) {
      setRedeemPartnerIds(campaignData?.allowRedeemPartners);
    }
  }, [campaignData?.allowRedeemPartners]);

  const form = useForm<z.infer<typeof partnerCampaignSchema>>({
    resolver: zodResolver(partnerCampaignSchema),
    defaultValues: {
      defaultWallet: campaignData.defaultWallet as string,
      name: campaignData.name,
      image,
      status: campaignData.status,
    },
  });
  return (
    <Form {...form}>
      <form
        action={(formData: FormData) => {
          const data = {
            name: formData.get('name') as string,
            image,
            defaultWallet: Number(formData.get('defaultWallet')),
            allowTopupPartners: topupPartnerIds,
            allowRedeemPartners: redeemPartnerIds,
            menu: menus,
            status: formData.get('status') as string,
          };

          editPartnerCampaignAction(
            partnerId,
            campaignData.id as unknown as string,
            data,
          );
        }}
        className="flex flex-wrap my-4"
      >
        <MainCampaignSection {...{ form, campaignData, setImage }} />

        <ApplicationMenuSection {...{ menus, setMenus }} />

        <AllowedPartnerSection
          {...{
            partnerListData,
            topupPartnerIds,
            redeemPartnerIds,
            setTopupPartnerIds,
            setRedeemPartnerIds,
            partnerId,
            campaignId: campaignData.id,
          }}
        />
      </form>
    </Form>
  );
};

export default EditCampaignForm;
