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
import { PartnerBankingAccountType } from "@/types/partner";
import { useFormStatus } from "react-dom";
import useActions from "./actions";
import { Trash } from "@phosphor-icons/react/dist/ssr";

interface DeletePartnerBankingAccountModalProps {
  bankingAccount: PartnerBankingAccountType;
  partnerId: string;
}

const SubmitButton: React.FC<{ onClick: () => Promise<void> }> = ({
  onClick,
}) => {
  const { pending } = useFormStatus();

  return (
    <AlertDialogAction
      isLoading={pending}
      variant="destructive"
      onClick={onClick}
    >
      Delete
    </AlertDialogAction>
  );
};

const CancelButton = () => {
  return <AlertDialogCancel>Cancel</AlertDialogCancel>;
};

const DeletePartnerBankingAccountModal = ({
  bankingAccount,
  partnerId,
}: DeletePartnerBankingAccountModalProps) => {
  const { deletePartnerBankingAccountAction } = useActions();
  return (
    <AlertDialog>
      <AlertDialogTrigger>
        <Button size={"sm"} variant={"destructive"}>
          <Trash />
        </Button>
      </AlertDialogTrigger>

      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>
            {bankingAccount.accountHolderName}
          </AlertDialogTitle>
          <AlertDialogDescription>
            Are you sure want to delete this bank account?
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter>
          <CancelButton />
          <SubmitButton
            onClick={() =>
              deletePartnerBankingAccountAction(partnerId, bankingAccount.id)
            }
          />
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default DeletePartnerBankingAccountModal;
