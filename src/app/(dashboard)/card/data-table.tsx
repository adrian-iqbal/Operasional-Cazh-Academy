import { CardDataType, CardType } from "@/types/card";
import { DataTable, EmptyState } from "@/components/templates";
import columns from "./columns";
import { PartnerDataType } from "@/types/partner";
import useActions from "./actions";

const ListEmptyComponent = () => {
  return (
    <EmptyState
      title="You do not have any card data"
      description="Please add card data first"
    />
  );
};

interface CardTableProps {
  data: CardDataType | undefined;
  partnerList: PartnerDataType[];
  status: string | null | undefined;
  partnerId: string | null | undefined;
  userStatus: string | null | undefined;
  orderType: string | null | undefined;
  startDate: string;
  endDate: string;
}

const CardTable = ({
  data,
  partnerList,
  startDate,
  endDate,
  status,
  userStatus,
  partnerId,
  orderType,
}: CardTableProps) => {
  const { exportAction } = useActions();
  if (!data) return null;

  const cardData = data.data;

  const filters = [
    {
      key: "partnerId",
      label: "Partner",
      data: [
        { label: "All Partner", value: "all" },
        ...partnerList.map((partner) => ({
          label: partner.name,
          value: partner.name,
          id: partner.id,
        })),
      ],
      withSearch: true,
      searchKey: "partnerKeyword",
    },
    {
      key: "status",
      label: "Status",
      data: [
        { label: "All Status", value: "all" },
        { label: "Active", value: "active" },
        { label: "Inactive", value: "inactive" },
      ],
    },
    {
      key: "userStatus",
      label: "User Status",
      data: [
        {
          label: "All User Status",
          value: "all",
        },
        {
          label: "Assigned",
          value: "assigned",
        },
        {
          label: "Unassigned",
          value: "unassigned",
        },
      ],
    },
  ];

  return (
    <DataTable<CardType>
      filterData={filters}
      data={cardData}
      actionsData={{
        export: () =>
          exportAction({
            partnerId,
            status,
            userStatus,
            orderType,
            startDate,
            endDate,
          }),
      }}
      actions={["export", "search", "pagination", "filter"]}
      columns={columns}
      totalData={data.count}
      ListEmptyComponent={ListEmptyComponent}
    />
  );
};

export default CardTable;
