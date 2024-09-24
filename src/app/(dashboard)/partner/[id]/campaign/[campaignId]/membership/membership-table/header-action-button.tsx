'use client';

import { Button } from '@/components/ui/button';

type PropsType = {
  setIsVisible: (v: boolean) => void;
};

const HeaderActionButton = ({ setIsVisible }: PropsType) => {
  return (
    <div>
      <div className="flex items-center space-x-4">
        <Button onClick={() => setIsVisible?.(true)}>
          <span>Generate Membership</span>
        </Button>
      </div>
    </div>
  );
};

export default HeaderActionButton;
