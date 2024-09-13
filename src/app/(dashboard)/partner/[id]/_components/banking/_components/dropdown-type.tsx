'use client';
import React, { useState } from 'react';

import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

type FormType = {
  onChange: (value: string) => void;
  value: string;
};

type DropdownTypeProps = {
  form: FormType;
};

const DropdownType = ({ form }: DropdownTypeProps) => {
  return (
    <span className="w-full ml-3">
      <Select
        onValueChange={form.onChange}
        name="type"
        defaultValue={form.value}
      >
        <SelectTrigger className="w-full">
          <SelectValue placeholder="Select a banking type" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>Banking Type</SelectLabel>
            <SelectItem value="bankingV1">Banking V1</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
    </span>
  );
};

export default DropdownType;
