import {
  AlertDialog,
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

interface DeletePartnerBankingAccountModalProps {
  bankingAccount: PartnerBankingAccountType;
  partnerId: string;
}

const SubmitButton: React.FC<{ onClick: () => Promise<void> }> = ({
  onClick,
}) => {
  const { pending } = useFormStatus();
  return (
    <Button onClick={onClick} variant={"destructive"} isLoading={pending}>
      Delete
    </Button>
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
          Delete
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
