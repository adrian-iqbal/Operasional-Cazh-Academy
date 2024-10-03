// tabs.tsx
'use client';

import * as React from 'react';
import * as TabsPrimitive from '@radix-ui/react-tabs';
import { ChevronDown } from 'lucide-react';
import { ScrollArea, ScrollBar } from './scroll-area';

import { cn } from '@/lib/utils';
import Link from 'next/link';

const Tabs = TabsPrimitive.Root;

const TabsList = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.List>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.List>
>(({ className, ...props }, ref) => (
  <ScrollArea className="w-full">
    <TabsPrimitive.List
      ref={ref}
      className={cn(
        'inline-flex h-9 items-center justify-center rounded-lg p-1 text-muted-foreground',
        className,
      )}
      {...props}
    />

    <ScrollBar orientation="horizontal" />
  </ScrollArea>
));
TabsList.displayName = TabsPrimitive.List.displayName;

const TabsDropdownItem = ({ label, href }: { label: string; href: string }) => {
  return (
    <Link
      href={href}
      className="block px-4 py-2 text-sm text-foreground hover:bg-accent"
    >
      {label}
    </Link>
  );
};

const TabsTrigger = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Trigger> & {
    hasDropdown?: boolean;
    dropdownContent?: {
      label: string;
      href: string;
    }[];
  }
>(({ className, hasDropdown, dropdownContent, children, ...props }, ref) => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <TabsPrimitive.Trigger
      ref={ref}
      className={cn(
        'inline-flex items-center justify-center whitespace-nowrap px-3 py-1 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:text-primary hover:text-primary data-[state=active]:shadow group border-b-2 border-transparent data-[state=active]:border-primary relative',
        className,
      )}
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
      {...props}
    >
      {children}
      {hasDropdown && (
        <>
          <ChevronDown className="ml-1 h-4 w-4 transition-transform group-hover:rotate-180" />
          {isOpen && (
            <div className="absolute top-full left-0 mt-1 w-48 rounded-md bg-background shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none z-10">
              {dropdownContent &&
                dropdownContent.map((item, index) => (
                  <TabsDropdownItem
                    key={index}
                    label={item.label}
                    href={item.href}
                  />
                ))}
            </div>
          )}
        </>
      )}
    </TabsPrimitive.Trigger>
  );
});
TabsTrigger.displayName = TabsPrimitive.Trigger.displayName;

const TabsContent = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Content>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.Content
    ref={ref}
    className={cn(
      'mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
      className,
    )}
    {...props}
  />
));
TabsContent.displayName = TabsPrimitive.Content.displayName;

export { Tabs, TabsList, TabsTrigger, TabsContent };
