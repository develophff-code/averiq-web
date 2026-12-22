import { createContext, useContext } from 'react';

export interface RouterContextValue {
  pathname: string;
  navigate: (to: string) => void;
}

export const RouterContext = createContext<RouterContextValue>({
  pathname: '/',
  navigate: () => {}
});

export function useRouter(): RouterContextValue {
  return useContext(RouterContext);
}
