'use client';
import { useCurrentParams } from '@/hooks';
import React from 'react';
import { Button } from '@/components/ui/button';

const ButtonEditCampaign = () => {
  const { currentParams, replace } = useCurrentParams();
  return (
    <Button
      onClick={() => {
        currentParams.set('isEditCampaign', 'true');
        replace();
      }}
    >
      Edit Campaign
    </Button>
  );
};

export default ButtonEditCampaign;
