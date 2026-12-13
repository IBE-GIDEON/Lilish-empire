"use client";

import { useCallback, useState } from "react";
import LoadingScreen from "@/components/LoadingScreen";
import HeroVideoPortal from "@/components/HeroVideoPortal";

export default function PortalEntry() {
  const [playTrigger, setPlayTrigger] = useState(0);

  const kickVideo = useCallback(() => {
    setPlayTrigger((n) => n + 1);
  }, []);

  return (
    <>
      <LoadingScreen onFadeStart={kickVideo} onComplete={kickVideo} />
      <HeroVideoPortal playTrigger={playTrigger} />
    </>
  );
}
