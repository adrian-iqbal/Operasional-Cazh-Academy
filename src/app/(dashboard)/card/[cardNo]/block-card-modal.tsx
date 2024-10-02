'use client';
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogAction,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import useActions from './actions';

const BlockCardModal = ({
  cardNo,
  block,
}: {
  cardNo: string;
  block: boolean;
}) => {
  const { blockAction, unblockAction } = useActions();

  const handleAction = () => {
    if (block) {
      blockAction(cardNo);
    } else {
      unblockAction(cardNo);
    }
  };
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant={'destructive'}>{block ? 'Block' : 'Unblock'}</Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>
            {block ? 'Block' : 'Unblock'} Card
          </AlertDialogTitle>
          <AlertDialogDescription></AlertDialogDescription>
        </AlertDialogHeader>

        <p>Are you sure want to {block ? 'block' : 'unblock'} this card?</p>

        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={handleAction}>
            {block ? 'Block' : 'Unblock'}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default BlockCardModal;
