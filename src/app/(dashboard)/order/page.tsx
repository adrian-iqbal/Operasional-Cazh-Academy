import {SectionWrapper, Navbar} from "@/components/layouts";
import {orderList} from "@/services";
import OrderPage from "./order";
import {addDays, format} from "date-fns";

type SearchParamsType = {
    [key: string]: string | undefined;
};

const Page = async ({
                        searchParams = {
                            page: `1`,
                            perPage: "10",
                        },
                    }: {
    searchParams: SearchParamsType;
}) => {
    const page = Number(searchParams["page"] ?? "1");
    const perPage = Number(searchParams["perPage"] ?? "10");
    const keyword = searchParams["keyword"] ?? "";
    const orderType = searchParams["type"] ?? "";
    const status = searchParams["status"] ?? "";
    const startDate = searchParams["from"] ?? format(new Date(), "yyyy-MM-dd");
    const endDate =
        searchParams["to"] ?? format(addDays(new Date(), 30), "yyyy-MM-dd");

    let orderData = {
        data: {
            data: [],
            count: 0
            , sums: {
                amount: 0,
                total: 0,
                fee: 0
            }
        },
    };
    let error;
    try {
        orderData = await orderList(perPage, page, keyword, {
            orderType: orderType == "all" ? "" : orderType,
            status: status == "all" ? "" : status,
            startDate,
            endDate,
        });
    } catch (err) {
        // @ts-expect-error ts-migrate(7006) FIXME: Parameter 'err' implicitly has an 'any' type.
        error = err.data.message as string;
    }

    const orders = orderData?.data ?? {
        data: [], count: 0, sums: {
            amount: 0,
            total: 0,
            fee: 0
        }
    };
    return (
        <>
            <Navbar title="Order"/>
            <SectionWrapper>
                <OrderPage
                    {...{
                        data: orders,
                        error,
                        keyword,
                        payload: {orderType: orderType == "all" ? "" : orderType},
                    }}
                />
            </SectionWrapper>
        </>
    );
};

export default Page;
