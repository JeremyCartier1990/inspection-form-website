"use client";

import { useEffect } from "react";
import { captureAndStoreTracking } from "@/lib/tracking";

export function TrackingCapture() {
  useEffect(() => {
    captureAndStoreTracking();
  }, []);

  return null;
}
