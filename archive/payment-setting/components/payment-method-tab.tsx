// tabs.tsx
'use client';

import * as React from 'react';
import * as TabsPrimitive from '@radix-ui/react-tabs';
import { ChevronDown } from 'lucide-react';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';

import { cn } from '@/lib/utils';
import Link from 'next/link';

const PaymentMethodTabs = TabsPrimitive.Root;

const PaymentMethodTabsList = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.List>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.List>
>(({ className, ...props }, ref) => (
  <ScrollArea className="w-full">
    <TabsPrimitive.List
      ref={ref}
      className={cn(
        'flex flex-col h-auto rounded-lg p-1 text-muted-foreground',
        className,
      )}
      {...props}
    />

    <ScrollBar orientation="vertical" />
  </ScrollArea>
));
PaymentMethodTabsList.displayName = TabsPrimitive.List.displayName;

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

const PaymentMethodTabsTrigger = React.forwardRef<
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
        'text-start whitespace-nowrap px-3 py-1 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:text-primary data-[state=active]:bg-nav-surface hover:text-primary group relative rounded-l',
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
PaymentMethodTabsTrigger.displayName = TabsPrimitive.Trigger.displayName;

const PaymentMethodTabsContent = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Content>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.Content
    ref={ref}
    className={cn(
      'ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 w-full p-4 bg-nav-surface',
      className,
    )}
    {...props}
  />
));
PaymentMethodTabsContent.displayName = TabsPrimitive.Content.displayName;

const PaymentMethodTabsLayout = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  return (
    <div className="flex w-full h-full">
      {' '}
      {/* Flex layout untuk trigger dan konten */}
      {children}
    </div>
  );
};

export {
  PaymentMethodTabs,
  PaymentMethodTabsList,
  PaymentMethodTabsTrigger,
  PaymentMethodTabsContent,
  PaymentMethodTabsLayout,
};
