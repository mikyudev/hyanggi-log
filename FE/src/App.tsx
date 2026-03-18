import { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { MobileFrame } from './components/layout/MobileFrame';
import { BottomNav, type TabId } from './components/layout/BottomNav';
import { useAppStore } from './store';
import { tabVariants, pushVariants, sheetVariants, fadeVariants } from './motion';
import type { TransitionType } from './types';
import {
  renderScreen,
  getActiveTab,
  BOTTOM_NAV_SCREENS,
} from './navigation/screenRegistry';

function getVariants(type: TransitionType) {
  switch (type) {
    case 'tab':
      return tabVariants;
    case 'push':
      return pushVariants;
    case 'sheet':
      return sheetVariants;
    case 'fade':
    default:
      return fadeVariants;
  }
}

export default function App() {
  const {
    screen,
    setScreen,
    navigateTo,
    goBack,
    selectedPerfumeId,
    transitionType,
    hasOnboarded,
    isAuthenticated,
    isAuthReady,
    isBootstrappingAuth,
    bootstrapAuth,
    setHasOnboarded,
  } = useAppStore();

  const [launchRequested, setLaunchRequested] = useState(false);

  useEffect(() => {
    void bootstrapAuth();
  }, [bootstrapAuth]);

  useEffect(() => {
    if (!launchRequested || screen !== 'launch' || !isAuthReady || isBootstrappingAuth) {
      return;
    }

    if (isAuthenticated) {
      setScreen('home');
      return;
    }

    setScreen(hasOnboarded ? 'auth-entry' : 'onboarding');
  }, [
    launchRequested,
    screen,
    isAuthReady,
    isBootstrappingAuth,
    isAuthenticated,
    hasOnboarded,
    setScreen,
  ]);

  const onLaunchComplete = useCallback(() => {
    setLaunchRequested(true);
  }, []);

  const onOnboardingComplete = useCallback(() => {
    setHasOnboarded(true);
    setScreen('auth-entry');
  }, [setHasOnboarded, setScreen]);

  const onLoginComplete = useCallback(() => {
    setScreen('home');
  }, [setScreen]);

  const onSignupComplete = useCallback(() => {
    setScreen('login');
  }, [setScreen]);

  const onEmotionComplete = useCallback(() => {
    navigateTo('analyzing');
  }, [navigateTo]);

  const onAnalyzingComplete = useCallback(() => {
    setScreen('results');
  }, [setScreen]);

  const handlers = useMemo(() => ({
    onLaunchComplete,
    onOnboardingComplete,
    onLoginComplete,
    onSignupComplete,
    onEmotionComplete,
    onAnalyzingComplete,
    navigateTo,
    goBack,
  }), [
    onLaunchComplete,
    onOnboardingComplete,
    onLoginComplete,
    onSignupComplete,
    onEmotionComplete,
    onAnalyzingComplete,
    navigateTo,
    goBack,
  ]);

  const handleTabChange = useCallback((tab: TabId) => {
    const tabScreenMap: Record<TabId, Parameters<typeof setScreen>[0]> = {
      home: 'home',
      search: 'search',
      diary: 'diary',
      mypage: 'mypage',
    };

    setScreen(tabScreenMap[tab]);
  }, [setScreen]);

<<<<<<< HEAD
  // ─── 렌더링 ───────────────────────────────────────
=======
  const selectedPerfume = mockPerfumes.find((perfume) => perfume.id === selectedPerfumeId);
>>>>>>> origin/test/user-api-test
  const showBottomNav = BOTTOM_NAV_SCREENS.includes(screen);
  const variants = useMemo(() => getVariants(transitionType), [transitionType]);

  return (
    <MobileFrame>
      <div className="relative w-full h-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={screen + (selectedPerfumeId || '')}
            className="w-full h-full"
            initial={variants.initial}
            animate={variants.animate}
            exit={variants.exit}
            transition={variants.transition}
          >
            {renderScreen(screen, handlers)}
          </motion.div>
        </AnimatePresence>

        {showBottomNav && (
          <BottomNav
            activeTab={getActiveTab(screen)}
            onTabChange={handleTabChange}
          />
        )}
      </div>
    </MobileFrame>
  );
}
