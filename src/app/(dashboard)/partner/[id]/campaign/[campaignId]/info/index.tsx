import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import PartnerCampaignModal from "../../../components/partner-campaign-modal";
import { CampaignDetailParams } from "../page";
import {
  PartnerCampaignByIdType,
  PartnerCampaignDetailByIdResponseType,
  PartnerDataType,
} from "@/types/partner";
import { getPartnerCampaignDetailById, partnerListOnly } from "@/services";
import { Separator } from "@/components/ui/separator";
import { DropdownAction } from "../../../tabs/info";
import Link from "next/link";

export default async function PartnerCampaignCampaign({
  id,
  campaignId,
}: CampaignDetailParams) {
  const campaignData: PartnerCampaignDetailByIdResponseType | undefined =
    await getPartnerCampaignDetailById(id, campaignId);
  const campaign: PartnerCampaignByIdType = campaignData?.data;

  const listPartnerOnlyData = await partnerListOnly({
    page: 1,
    perPage: 100000,
  });
  const partnerListData: PartnerDataType[] = listPartnerOnlyData?.data?.data;

  const datas = [
    {
      key: "name",
      label: "Name",
      value: campaign?.name,
    },
    {
      key: "defaultWallet",
      label: "Default Wallet",
      value:
        campaign?.CampaignWallets?.find(
          (data) => data.id === campaign?.defaultWallet
        )?.name ?? "-",
    },
    {
      key: "status",
      label: "Status",
      value: (
        <Badge variant={campaign?.status === "active" ? "success" : "failed"}>
          {campaign?.status}
        </Badge>
      ),
    },
  ];

  const applicationMenus = {
    key: "applicationMenu",
    label: "Application Menu",
    value: (
      <div className="font-semibold flex flex-wrap items-center gap-2">
        {!campaign?.menu?.filter((m) => m.status).length
          ? "-"
          : campaign?.menu?.map((menu) => {
              if (menu.status) {
                return (
                  <Badge
                    key={menu.label}
                    variant={"outline"}
                    className="laptop:w-1/4 mobileS:w-full"
                  >
                    {menu.label}
                  </Badge>
                );
              }
              return null;
            })}
      </div>
    ),
  };

  const allowedPartners = [
    {
      key: "allowTopupPartner",
      label: "Allow Topup Partner",
      value:
        campaign?.allowTopupPartners?.length === 0 ? (
          "All Partner"
        ) : (
          <div className="font-semibold flex flex-wrap gap-2 items-center">
            {campaign?.allowTopupPartners?.map((partner) => {
              const partnerData = partnerListData.find(
                (data: { id: string; name: string }) => data.id === partner
              );
              return (
                <Badge
                  key={partner}
                  className="laptop:w-1/3 mobileS:w-full flex flex-col gap-2"
                  variant={"outline"}
                >
                  {partnerData?.name + " - "}
                  <p className="font-normal mb-4">{partnerData?.email}</p>
                </Badge>
              );
            })}
          </div>
        ),
    },
    {
      key: "allowRedeemPartner",
      label: "Allow Redeem Partner",
      value:
        campaign?.allowRedeemPartners?.length === 0 ? (
          "All Partner"
        ) : (
          <div className="font-semibold flex flex-wrap gap-2 items-center">
            {campaign?.allowRedeemPartners?.map((partner) => {
              const partnerData = partnerListData.find(
                (data: { id: string; name: string }) => data.id === partner
              );
              return (
                <Badge
                  key={partner}
                  className="laptop:w-1/3 mobileS:w-full flex flex-col gap-2"
                  variant={"outline"}
                >
                  {partnerData?.name + " - "}
                  <p className="font-normal mb-4">{partnerData?.email}</p>
                </Badge>
              );
            })}
          </div>
        ),
    },
  ];

  return (
    <div className="py-4 flex flex-wrap">
      <div className="grid lg:grid-cols-3 gap-2">
        <div className="lg:col-span-1 col-span-2">
          <Card className="h-full">
            <CardHeader className="flex flex-row justify-between">
              <CardTitle className="flex gap-4 items-center">
                <Avatar className="w-16 h-16 ring ring-primary">
                  <AvatarFallback>{campaign?.name}</AvatarFallback>
                  <AvatarImage src={campaign?.image} />
                </Avatar>

                <h1>{campaign?.name}</h1>
              </CardTitle>

              <DropdownAction
                {...{
                  action: [
                    <Link
                      key="edit"
                      className="text-foreground"
                      href={`/partner/${id}/campaign/${campaign.id}/edit`}
                    >
                      Edit Campaign
                    </Link>,
                  ],
                }}
              />
            </CardHeader>

            <Separator className="mb-1" />

            <CardContent className="flex flex-col gap-3 justify-start">
              {datas.map((data) => (
                <div key={data.key} className="flex flex-row w-full flex-wrap">
                  <p className="laptop:w-1/2 mobileS:w-full">{data.label}</p>
                  <p className="text-sm text-muted-foreground laptop:w-1/2 mobileS:w-full">
                    {data.value}
                  </p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <div className="col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Application Menu</CardTitle>
            </CardHeader>

            <CardContent>{applicationMenus.value}</CardContent>
          </Card>
        </div>
      </div>

      <div className="mt-2 w-full grid lg:grid-cols-2 gap-2">
        {allowedPartners.map((data) => (
          <div className="w-full" key={data.key}>
            <Card className="h-full">
              <CardHeader>
                <CardTitle>{data.label}</CardTitle>
              </CardHeader>

              <CardContent>{data.value}</CardContent>
            </Card>
          </div>
        ))}
      </div>

      <PartnerCampaignModal
        {...{ partnerId: id, campaignData: campaign, partnerListData }}
      />
    </div>
  );
}
