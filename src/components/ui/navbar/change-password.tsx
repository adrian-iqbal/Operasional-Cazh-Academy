import { LockIcon } from '@/components/icons/cazh-icon';
import { Button } from '../button';
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';

const ChangePasswordModal = () => {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button
          variant={'ghost'}
          className="w-full flex gap-4 justify-start m-0 p-0 hover:bg-transparent"
        >
          <LockIcon className="w-4 h-4 text-icon" />
          <span>Change Password</span>
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>Change Password</AlertDialogContent>
    </AlertDialog>
  );
};

export default ChangePasswordModal;
