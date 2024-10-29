"use client";
import { useState, useEffect } from "react";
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
import { Button } from "@/components/ui/button";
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
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { partnerCampaignSchema } from "@/schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Input } from "@/components/ui/input";
import { useFormStatus } from "react-dom";
import useActions from "./actions";
import { useCurrentParams } from "@/hooks";
import { PartnerCampaignByIdType, PartnerDataType } from "@/types/partner";
import DropdownPartnerList from "../campaign/[campaignId]/info/dropdown-partner-list";
import FileUploadDropzone from "@/components/ui/file-upload-dropzone";

type PartnerCampaignModalProps = {
  partnerId: string;
  campaignData?: PartnerCampaignByIdType;
  partnerListData?: PartnerDataType[];
};

const SubmitButton = () => {
  const { pending } = useFormStatus();
  const { currentParams, replace } = useCurrentParams();

  return (
    <AlertDialogAction
      isLoading={pending}
      onClick={() => {
        if (currentParams.has("isEditCampaign")) {
          currentParams.delete("isEditCampaign");
        }

        if (currentParams.has("isAddCampaign")) {
          currentParams.delete("isAddCampaign");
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
    if (currentParams.has("isEditCampaign")) {
      currentParams.delete("isEditCampaign");
    }

    if (currentParams.has("isAddCampaign")) {
      currentParams.delete("isAddCampaign");
    }

    replace();
  };
  return <AlertDialogCancel onClick={onCancel}>Cancel</AlertDialogCancel>;
};

const PartnerCampaignForm = ({
  partnerId,
  campaignData,
  partnerListData,
}: PartnerCampaignModalProps) => {
  const { addPartnerCampaignAction, editPartnerCampaignAction } = useActions();
  const { currentParams } = useCurrentParams();
  const isEditCampaign = currentParams.get("isEditCampaign") == "true";
  const [image, setImage] = useState<string>(
    campaignData?.image ??
      "https://cazh-cdn.sgp1.digitaloceanspaces.com/partner/PT-Cash-Card_F367EEQUE.jpg.jpg"
  );

  const [topupPartnerIds, setTopupPartnerIds] = useState<string[]>([]);
  const [redeemPartnerIds, setRedeemPartnerIds] = useState<string[]>([]);
  const [menus, setMenus] = useState<{ label: string; status: boolean }[]>(
    campaignData?.menu ?? []
  );

  useEffect(() => {
    if (isEditCampaign && campaignData?.allowTopupPartners) {
      setTopupPartnerIds(campaignData?.allowTopupPartners);
    }
  }, [campaignData?.allowTopupPartners, isEditCampaign]);

  useEffect(() => {
    if (isEditCampaign && campaignData?.allowRedeemPartners) {
      setRedeemPartnerIds(campaignData?.allowRedeemPartners);
    }
  }, [campaignData?.allowRedeemPartners, isEditCampaign]);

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
    setTopupPartnerIds([...topupPartnerIds, ""]);
  };

  const handleDeleteRedeemPartnerId = () => {
    const updatedPartnerIds = [...redeemPartnerIds];
    updatedPartnerIds.splice(redeemPartnerIds.length - 1, 1);
    setRedeemPartnerIds(updatedPartnerIds);
  };

  const handleAddRedeemPartnerId = () => {
    setRedeemPartnerIds([...redeemPartnerIds, ""]);
  };

  const handleSelectRedeemPartnerId = (id: string, index: number) => {
    const updatedPartnerIds = [...redeemPartnerIds];
    updatedPartnerIds[index] = id;
    setRedeemPartnerIds(updatedPartnerIds);
  };

  const form = useForm<z.infer<typeof partnerCampaignSchema>>({
    resolver: zodResolver(partnerCampaignSchema),
    defaultValues: {
      name: campaignData?.name ?? "",
      image,
      defaultWallet: campaignData?.defaultWallet ?? "",
      status: campaignData?.status ?? "active",
    },
  });
  return (
    <Form {...form}>
      <form
        action={(formData: FormData) => {
          if (campaignData) {
            const data = {
              name: formData.get("name") as string,
              image,
              defaultWallet: formData.get("defaultWallet") as string,
              allowTopupPartners: topupPartnerIds,
              allowRedeemPartners: redeemPartnerIds,
              menu: menus,
              status: formData.get("status") as string,
            };

            editPartnerCampaignAction(
              partnerId,
              campaignData.id as unknown as string,
              data
            );
          } else {
            addPartnerCampaignAction(formData, partnerId, image);
          }
        }}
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

        {/* additional field for edit campaign */}

        {campaignData && (
          <>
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
                      <SelectTrigger>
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
                            )
                          )}
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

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
                      variant={"destructive"}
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
                      variant={"destructive"}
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

            <div>
              <span className="text-sm">Application Menu</span>

              <div>
                {menus.map((menu: { label: string; status: boolean }) => (
                  <div key={menu.label} className="flex gap-2 my-1">
                    <Checkbox
                      id={menu.label}
                      checked={menu.status}
                      onCheckedChange={(checked: boolean) => {
                        const updatedMenus = menus.map((m) =>
                          m.label === menu.label
                            ? { label: m.label, status: checked }
                            : m
                        );
                        setMenus(updatedMenus);
                      }}
                    />

                    <Label htmlFor={menu.label}>{menu.label}</Label>
                  </div>
                ))}
              </div>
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
                      <SelectTrigger>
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
          </>
        )}

        <AlertDialogFooter className="mt-4">
          <CancelButton />
          <SubmitButton />
        </AlertDialogFooter>
      </form>
    </Form>
  );
};

const AddPartnerCampaignModal = ({ partnerId }: PartnerCampaignModalProps) => {
  const { currentParams } = useCurrentParams();
  return (
    <AlertDialog open={currentParams.get("isAddCampaign") == "true"}>
      {/* <AlertDialogTrigger asChild>
        <Button>Add Campaign</Button>
      </AlertDialogTrigger> */}

      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Add Campaign</AlertDialogTitle>
          <AlertDialogDescription></AlertDialogDescription>
        </AlertDialogHeader>
        <PartnerCampaignForm {...{ partnerId }} />
      </AlertDialogContent>
    </AlertDialog>
  );
};

const DetailPartnerCampaignModal = ({
  partnerId,
  campaignData,
  partnerListData,
}: PartnerCampaignModalProps) => {
  const { currentParams } = useCurrentParams();
  return (
    <AlertDialog open={currentParams.has("isEditCampaign")}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Edit Campaign</AlertDialogTitle>
          <AlertDialogDescription></AlertDialogDescription>
        </AlertDialogHeader>
        <PartnerCampaignForm
          {...{ partnerId, campaignData, partnerListData }}
        />
      </AlertDialogContent>
    </AlertDialog>
  );
};

const PartnerCampaignModal = ({
  partnerId,
  campaignData,
  partnerListData,
}: PartnerCampaignModalProps) => {
  return (
    <>
      <AddPartnerCampaignModal {...{ partnerId }} />
      <DetailPartnerCampaignModal
        {...{ partnerId, campaignData, partnerListData }}
      />
    </>
  );
};

export default PartnerCampaignModal;
