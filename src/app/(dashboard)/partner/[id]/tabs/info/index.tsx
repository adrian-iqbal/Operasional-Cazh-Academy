import Image from "next/image";
// import { cityList, provinceList } from '@/services/data-service';
import { getPartnerById } from "@/services/partner-service";
import { Badge } from "@/components/ui/badge";
import {
  TooltipProvider,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { PartnerByIdResponseType } from "@/types/partner";
// import PartnerModal from '../../_modal/partner-modal';
import { Params } from "../../page";
import ButtonExtendPackage from "./button-extend-package";
import ButtonImplementPackage from "./button-implement-package";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { DotsThreeVertical } from "@phosphor-icons/react/dist/ssr";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import Link from "next/link";

export function DropdownAction({ action }: { action: React.ReactNode[] }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost">
          <DotsThreeVertical className="font-semibold" size={20} />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuLabel>Action</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          {action
            .filter((item) => item !== null)
            .map((item, index) => (
              <DropdownMenuItem key={index}>{item}</DropdownMenuItem>
            ))}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export default async function PartnerDetailInfo({
  id,
}: Params & { id: string }) {
  const infoData: PartnerByIdResponseType | undefined = await getPartnerById(
    id
  );
  const info = infoData?.data;
  const datas = [
    {
      key: "client",
      label: "Client",
      value: info?.client?.name,
    },
    {
      key: "name",
      label: "Name",
      value: info?.name,
    },
    {
      key: "company",
      label: "Company",
      value: info?.company,
    },
    {
      key: "address",
      label: "Address",
      value: info?.address,
    },
    {
      key: "province",
      label: "Province",
      value: info?.province,
    },
    {
      key: "city",
      label: "City",
      value: info?.city,
    },
    {
      key: "phone",
      label: "Phone",
      value: info?.phone,
    },
    {
      key: "email",
      label: "Email",
      value: info?.email,
    },
    {
      key: "pic",
      label: "PIC",
      value: info?.pic,
    },
    {
      key: "picPhone",
      label: "PIC Phone",
      value: info?.picPhone,
    },
    {
      key: "status",
      label: "Status",
      value: (
        <Badge variant={info?.status === "active" ? "success" : "failed"}>
          {info?.status}
        </Badge>
      ),
    },
    {
      key: "package",
      label: "Package",
      value: (
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger>
              <div className="flex flex-row items-center">
                <p>{info?.packageData?.name + " ⓘ"}</p>
              </div>
            </TooltipTrigger>
            <TooltipContent>
              <p>{`Price: ${
                info?.packageData?.price == 0
                  ? "Free"
                  : info?.packageData?.price
              }`}</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      ),
    },
    {
      key: "expiredPackage",
      label: "Expired Package",
      value: (
        <p
          className={`${
            info?.expiredDaysText?.includes("EXPIRED") ? "text-text-danger" : ""
          }`}
        >
          {info?.expiredDaysText?.includes("EXPIRED")
            ? info?.expiredDaysText?.match(/.{1,1}/g)?.join(" ")
            : info?.expiredDaysText}
        </p>
      ),
    },
    {
      key: "referral",
      label: "Referral",
      value: info?.referral,
    },
    {
      key: "imageHeaderPrinter",
      label: "Image Header Printer",
      value: info?.imageHeaderPrinter ? (
        <Image
          src={info?.imageHeaderPrinter}
          alt="Header Printer"
          width={100}
          height={100}
          layout="responsive"
        />
      ) : (
        "not yet setup"
      ),
    },
  ];
  return (
    <div className="p-4">
      {info && (
        <div className="flex flex-col tablet:flex-row">
          <Card className="w-full">
            <CardHeader className="flex flex-row justify-between">
              <header className="flex flex-col gap-2">
                <CardTitle>Info Partner</CardTitle>
                <CardDescription>Information Detail Partner</CardDescription>
              </header>
              <DropdownAction
                {...{
                  action: [
                    <Link
                      key="edit"
                      className="text-foreground"
                      href={`/partner/${info.id}/edit`}
                    >
                      Edit Partner
                    </Link>,
                    // info?.package !== info?.currentPackage ? (
                    //   <ButtonImplementPackage
                    //     key="implement"
                    //     {...{ data: info }}
                    //   />
                    // ) : null,
                    // !info?.packageData?.isDefault ? (
                    //   <ButtonExtendPackage key="extend" {...{ data: info }} />
                    // ) : null,
                  ],
                }}
              />
            </CardHeader>
            <Separator className="mb-5" />
            <CardContent className="flex flex-col gap-3 justify-start">
              {datas.map((data) => (
                <div key={data.key} className="flex flex-row w-full">
                  <p className="w-1/2">{data.label}</p>
                  <p className="text-sm text-muted-foreground w-1/2">
                    {data.value}
                  </p>
                </div>
              ))}
              <div className="flex gap-2">
                {info?.package !== info?.currentPackage ? (
                  <ButtonImplementPackage {...{ data: info }} />
                ) : null}

                {!info?.packageData?.isDefault ? (
                  <ButtonExtendPackage {...{ data: info }} />
                ) : null}
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
