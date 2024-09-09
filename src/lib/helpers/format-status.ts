import { StatusType } from '@/types/general';

export const formatStatus = (status: StatusType | boolean) => {
  if (typeof status === 'boolean') {
    return status ? 'ACTIVE' : 'INACTIVE';
  } else {
    return status === 'ACTIVE' ? true : false;
  }
};
