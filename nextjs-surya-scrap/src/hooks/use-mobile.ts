"use client";

import { useState, useEffect } from "react";

const MOBILE_BREAKPOINT = 768;

export function useIsMobile() {
  // Initialize with false, will be updated by the effect
  const [isMobile, setIsMobile] = useState<boolean>(false);

  useEffect(() => {
    let mounted = true;
    
    const checkMobile = () => {
      if (mounted) {
        setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
      }
    };

    // Initial check
    checkMobile();
    
    // Listen for resize events
    window.addEventListener("resize", checkMobile);
    
    return () => {
      mounted = false;
      window.removeEventListener("resize", checkMobile);
    };
  }, []);

  return isMobile;
}
