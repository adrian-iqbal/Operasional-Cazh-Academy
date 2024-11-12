"use client";

import * as React from "react";
import { format } from "date-fns";
import { DateRange } from "react-day-picker";
import { Calendar as CalendarIcon } from "@phosphor-icons/react/dist/ssr";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useCurrentParams } from "@/hooks";
import dayjs from "dayjs";

export default function RangeDate({
  className,
  onValueChange,
}: React.HTMLAttributes<HTMLDivElement> & {
  onValueChange?: (range: DateRange | undefined) => void;
}) {
  const { currentParams } = useCurrentParams();
  const [date, setDate] = React.useState<DateRange | undefined>({
    from: new Date(
      currentParams.get("from") || dayjs().startOf("month").toDate()
    ),
    to: new Date(currentParams.get("to") || dayjs().endOf("month").toDate()),
  });

  const onSelect = (range: DateRange | undefined) => {
    setDate(range);
  };

  onValueChange && onValueChange(date);

  return (
    <div className={cn("grid gap-2", className)}>
      <Popover>
        <PopoverTrigger asChild>
          <Button
            id="date"
            variant={"outline"}
            className={cn(
              "h-11 justify-start text-left font-normal flex gap-2 w-full bg-surface-lowered/50 border border-border shadow",
              !date && "text-muted-foreground"
            )}
          >
            <CalendarIcon size={20} />
            {date?.from ? (
              date.to ? (
                <>
                  {format(date.from, "LLL dd, y")} -{" "}
                  {format(date.to, "LLL dd, y")}
                </>
              ) : (
                format(date.from, "LLL dd, y")
              )
            ) : (
              <span>Pick a date</span>
            )}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="start">
          <Calendar
            initialFocus
            mode="range"
            defaultMonth={date?.from}
            selected={date}
            onSelect={onSelect}
            numberOfMonths={2}
          />
        </PopoverContent>
      </Popover>
    </div>
  );
}
