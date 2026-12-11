import { createContext } from 'react';

type TabsContextValue = {
  value: string | undefined;
  indicatorId: string;
};

export const TabsContext = createContext<TabsContextValue>({
  value: undefined,
  indicatorId: 'tabs-indicator',
});
