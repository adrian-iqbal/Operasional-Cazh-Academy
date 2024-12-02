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
import {Button} from "@/components/ui/button";
import {transactionTypes} from "@/constants/transaction-types";
import {PaymentMethodType, TransactionType} from "@/types/payment-setting";
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form";
import {useForm} from "react-hook-form";
import {z} from "zod";
import {partnerTransactionSchema} from "@/schemas";
import {useState} from "react";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import {Input} from "@/components/ui/input";
import {useFormStatus} from "react-dom";
import useActions from "./actions";
import {Switch} from "@/components/ui/switch";
import {Pencil} from "@phosphor-icons/react/dist/ssr";

interface EditTransactionModalProps {
    transaction: TransactionType;
    paymentMethods: PaymentMethodType[];
    partnerId: string;
}

const SubmitButton = () => {
    const {pending} = useFormStatus();

    return <AlertDialogAction isLoading={pending}>Save</AlertDialogAction>;
};

const CancelButton = () => {
    return <AlertDialogCancel>Cancel</AlertDialogCancel>;
};

const EditTransactionForm = ({
                                 transaction,
                                 paymentMethods,
                                 partnerId,
                             }: EditTransactionModalProps) => {
    const [paymentMethod, setPaymentMethod] = useState<PaymentMethodType>(
        transaction.paymentMethod
    );

    const {editPartnerTransactionAction} = useActions();

    const form = useForm<z.infer<typeof partnerTransactionSchema>>({
        defaultValues: {
            paymentMethodId: transaction.paymentMethod.id,
            paymentVendorId: transaction.paymentVendor.id,
            sequence: transaction.sequence,
            minimumAmount: transaction.minimumAmount,
            fee: transaction.fee,
            type: transaction.type,
            feeModel: transaction.feeModel,
            instructionLink: transaction.instructionLink as string,
            paymentLink: transaction.paymentLink,
            status: transaction.status,
        },
    });

    return (
        <Form {...form}>
            <form
                className="space-y-4"
                action={(formData: FormData) =>
                    editPartnerTransactionAction(
                        formData,
                        partnerId,
                        transaction.id as string
                    )
                }
            >
                <FormField
                    control={form.control}
                    name="sequence"
                    render={({field}) => (
                        <FormItem>
                            <FormLabel>Sequence</FormLabel>
                            <FormControl>
                                <Input placeholder="Sequence" type="number" {...field} />
                            </FormControl>
                            <FormMessage/>
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="paymentMethodId"
                    render={({field}) => (
                        <FormItem>
                            <FormLabel>Payment Method</FormLabel>
                            <FormControl>
                                <Select
                                    onValueChange={(value) => {
                                        const selectedPaymentMethod = paymentMethods.find(
                                            (method) => method.id === value
                                        ) as PaymentMethodType;

                                        setPaymentMethod(selectedPaymentMethod);
                                        field.onChange(value);
                                    }}
                                    {...field}
                                >
                                    <SelectTrigger className="bg-background">
                                        <SelectValue placeholder="Select Payment Method"/>
                                    </SelectTrigger>
                                    <SelectContent>
                                        {paymentMethods.map((method) => (
                                            <SelectItem key={method.id} value={method.id}>
                                                {method.name}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </FormControl>
                            <FormMessage/>
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="type"
                    render={({field}) => (
                        <FormItem>
                            <FormLabel>Type</FormLabel>
                            <FormControl>
                                <Select onValueChange={field.onChange} {...field}>
                                    <SelectTrigger className="bg-background">
                                        <SelectValue placeholder="Select type"/>
                                    </SelectTrigger>
                                    <SelectContent>
                                        {transactionTypes.map((type) => (
                                            <SelectItem key={type.value} value={type.value}>
                                                {type.label}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </FormControl>
                            <FormMessage/>
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="paymentVendorId"
                    render={({field}) => (
                        <FormItem>
                            <FormLabel>Payment Vendor</FormLabel>
                            <FormControl>
                                <Select onValueChange={field.onChange} {...field}>
                                    <SelectTrigger className="bg-background">
                                        <SelectValue placeholder="Select Vendor"/>
                                    </SelectTrigger>
                                    <SelectContent>
                                        {paymentMethod.vendors &&
                                            paymentMethod.vendors.map((vendor) => (
                                                <SelectItem key={vendor.id} value={vendor.id}>
                                                    {vendor.name}
                                                </SelectItem>
                                            ))}
                                    </SelectContent>
                                </Select>
                            </FormControl>
                            <FormMessage/>
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="minimumAmount"
                    render={({field}) => (
                        <FormItem>
                            <FormLabel>Minimum Amount</FormLabel>
                            <FormControl>
                                <Input placeholder="Minimum Amount" type="number" {...field} />
                            </FormControl>
                            <FormMessage/>
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="feeModel"
                    render={({field}) => (
                        <FormItem>
                            <FormLabel>Fee Model</FormLabel>
                            <FormControl>
                                <Select onValueChange={field.onChange} {...field}>
                                    <SelectTrigger className="bg-background">
                                        <SelectValue placeholder="Select type"/>
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="fix_price">Fix Price</SelectItem>
                                        <SelectItem value="percent">Percent</SelectItem>
                                    </SelectContent>
                                </Select>
                            </FormControl>
                            <FormMessage/>
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="fee"
                    render={({field}) => (
                        <FormItem>
                            <FormLabel>Fee</FormLabel>
                            <FormControl>
                                <Input placeholder="Fee" type="number" {...field} />
                            </FormControl>
                            <FormMessage/>
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="instructionLink"
                    render={({field}) => (
                        <FormItem>
                            <FormLabel>Instruction Link</FormLabel>
                            <FormControl>
                                <Input placeholder="Instruction Link" {...field} />
                            </FormControl>
                            <FormMessage/>
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="paymentLink"
                    render={({field}) => (
                        <FormItem className="flex gap-2 items-center">
                            <FormLabel>Payment Link</FormLabel>
                            <FormControl>
                                <Switch
                                    onCheckedChange={field.onChange}
                                    checked={field.value as unknown as boolean}
                                    name="paymentLink"
                                />
                            </FormControl>
                            <FormMessage/>
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="status"
                    render={({field}) => (
                        <FormItem>
                            <FormLabel>Status</FormLabel>
                            <FormControl>
                                <Select onValueChange={field.onChange} {...field}>
                                    <SelectTrigger className="bg-background">
                                        <SelectValue placeholder="Select type"/>
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="active">Active</SelectItem>
                                        <SelectItem value="inactive">Inactive</SelectItem>
                                    </SelectContent>
                                </Select>
                            </FormControl>
                            <FormMessage/>
                        </FormItem>
                    )}
                />

                <AlertDialogFooter>
                    <CancelButton/>
                    <SubmitButton/>
                </AlertDialogFooter>
            </form>
        </Form>
    );
};

const EditTransactionModal = ({
                                  transaction,
                                  paymentMethods,
                                  partnerId,
                              }: EditTransactionModalProps) => {
    return (
        <AlertDialog>
            <AlertDialogTrigger>
                <Button size={"sm"}>
                    <Pencil/>
                </Button>
            </AlertDialogTrigger>

            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>{transaction.id}</AlertDialogTitle>
                    <AlertDialogDescription>
                        Please fill up this form to edit transaction {transaction.id}
                    </AlertDialogDescription>
                </AlertDialogHeader>

                <EditTransactionForm {...{transaction, paymentMethods, partnerId}} />
            </AlertDialogContent>
        </AlertDialog>
    );
};

export default EditTransactionModal;
