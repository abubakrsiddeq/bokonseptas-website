"use client";

import { useEffect } from "react";
import { loadAnalytics } from "@/lib/analytics";
import { useConsent } from "@/lib/consent";

// Starts visitor statistics once the visitor has allowed them. Page views on
// client-side navigation are counted by GA4's enhanced measurement (history
// changes), so nothing is sent per route here.
export function Analytics() {
  const allowed = useConsent()?.stats === true;
  useEffect(() => {
    if (allowed) loadAnalytics();
  }, [allowed]);
  return null;
}
