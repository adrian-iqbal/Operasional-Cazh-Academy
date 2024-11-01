import {
  AlertDialogAction,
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
import { PartnerProductVariant } from "@/types/partner";
import { Trash } from "@phosphor-icons/react/dist/ssr";
import { useFormStatus } from "react-dom";
import useActions from "./actions";

interface DeleteVariantModalProps {
  variant: PartnerProductVariant;
  partnerId: string;
}

const SubmitButton = ({ partnerId, variant }: DeleteVariantModalProps) => {
  const { pending } = useFormStatus();
  const { deletePartnerProductVariantAction } = useActions();
  return (
    <AlertDialogAction
      onClick={() =>
        deletePartnerProductVariantAction(
          partnerId,
          variant.productId,
          variant.id
        )
      }
      variant="destructive"
      isLoading={pending}
      type="submit"
    >
      Delete
    </AlertDialogAction>
  );
};

const CancelButton = () => {
  return <AlertDialogCancel>Cancel</AlertDialogCancel>;
};

const DeleteVariantModal = ({
  variant,
  partnerId,
}: DeleteVariantModalProps) => {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="destructive" size={"sm"}>
          <Trash />
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete {variant.name}</AlertDialogTitle>
          <AlertDialogDescription>
            Are you sure want to delete {variant.name}?
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter>
          <CancelButton />
          <SubmitButton {...{ variant, partnerId }} />
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default DeleteVariantModal;
