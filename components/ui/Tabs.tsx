'use client';

import * as React from 'react';
import { motion } from 'motion/react';
import { Tabs as TabsPrimitive } from 'radix-ui';

import { indicatorTransition } from '@/lib/motion/transitions';
import { cn } from '@/lib/utils';
import { TabsContext } from './utils/tabs-context';

type TabsProps = React.ComponentProps<typeof TabsPrimitive.Root>;

const Tabs: React.FC<TabsProps> = ({
  className,
  value,
  defaultValue,
  onValueChange,
  ...props
}) => {
  const indicatorId = React.useId();
  const [uncontrolledValue, setUncontrolledValue] =
    React.useState(defaultValue);
  const currentValue = value ?? uncontrolledValue;

  return (
    <TabsContext.Provider value={{ value: currentValue, indicatorId }}>
      <TabsPrimitive.Root
        data-slot="tabs"
        value={currentValue}
        onValueChange={(nextValue) => {
          setUncontrolledValue(nextValue);
          onValueChange?.(nextValue);
        }}
        className={cn('flex flex-col gap-2', className)}
        {...props}
      />
    </TabsContext.Provider>
  );
};

type TabsListProps = React.ComponentProps<typeof TabsPrimitive.List>;

const TabsList: React.FC<TabsListProps> = ({ className, ...props }) => (
  <TabsPrimitive.List
    data-slot="tabs-list"
    className={cn(
      'bg-muted text-muted-foreground inline-flex h-9 w-fit items-center justify-center rounded-lg p-1',
      className,
    )}
    {...props}
  />
);

type TabsTriggerProps = React.ComponentProps<typeof TabsPrimitive.Trigger>;

const TabsTrigger: React.FC<TabsTriggerProps> = ({
  className,
  children,
  value,
  ...props
}) => {
  const tabs = React.useContext(TabsContext);
  const isActive = tabs.value === value;

  return (
    <TabsPrimitive.Trigger
      data-slot="tabs-trigger"
      value={value}
      className={cn(
        "dark:data-[state=active]:text-foreground focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:outline-ring text-foreground dark:text-muted-foreground hover:text-foreground relative inline-flex h-[calc(100%-1px)] flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-md border border-transparent px-2 py-1 text-sm font-medium whitespace-nowrap transition-colors duration-300 focus-visible:ring-[3px] focus-visible:outline-1 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...props}
    >
      {isActive && (
        <motion.span
          aria-hidden
          layoutId={tabs.indicatorId}
          transition={indicatorTransition}
          className="bg-background dark:border-input dark:bg-input/30 absolute inset-0 rounded-md border border-transparent shadow-sm"
        />
      )}
      <span className="relative inline-flex items-center gap-1.5">
        {children}
      </span>
    </TabsPrimitive.Trigger>
  );
};

type TabsContentProps = React.ComponentProps<typeof TabsPrimitive.Content>;

const TabsContent: React.FC<TabsContentProps> = ({ className, ...props }) => (
  <TabsPrimitive.Content
    data-slot="tabs-content"
    className={cn('flex-1 outline-none', className)}
    {...props}
  />
);

export { Tabs, TabsContent, TabsList, TabsTrigger };
