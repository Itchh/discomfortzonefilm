"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

type HeroIdleContextValue = {
  readonly isHeroIdle: boolean;
  readonly setIsHeroIdle: (idle: boolean) => void;
  readonly isHeroInView: boolean;
  readonly setIsHeroInView: (inView: boolean) => void;
};

const HeroIdleContext = createContext<HeroIdleContextValue>({
  isHeroIdle: false,
  setIsHeroIdle: () => undefined,
  isHeroInView: false,
  setIsHeroInView: () => undefined,
});

export const useHeroIdle = (): HeroIdleContextValue => useContext(HeroIdleContext);

export const HeroIdleProvider = ({
  children,
}: {
  readonly children: ReactNode;
}): React.ReactElement => {
  const [isHeroIdle, setIsHeroIdle] = useState(false);
  const [isHeroInView, setIsHeroInView] = useState(false);
  return (
    <HeroIdleContext.Provider value={{ isHeroIdle, setIsHeroIdle, isHeroInView, setIsHeroInView }}>
      {children}
    </HeroIdleContext.Provider>
  );
};
