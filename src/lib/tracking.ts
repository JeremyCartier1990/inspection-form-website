import type { TrackingParams } from "./types";

export const TRACKING_STORAGE_KEY = "hcc_tracking";

const EMPTY_TRACKING: TrackingParams = {
  redtrack_click_id: "",
  utm_source: "",
  utm_medium: "",
  utm_campaign: "",
  utm_term: "",
  utm_content: "",
};

function readCookie(name: string) {
  if (typeof document === "undefined") return "";
  const match = document.cookie
    .split("; ")
    .find((row) => row.startsWith(`${name}=`));
  return match ? decodeURIComponent(match.split("=").slice(1).join("=")) : "";
}

function firstNonEmpty(...values: Array<string | null | undefined>) {
  return values.find((value) => Boolean(value && value.trim()))?.trim() ?? "";
}

export function captureTrackingFromLocation(
  search = typeof window === "undefined" ? "" : window.location.search,
): TrackingParams {
  const params = new URLSearchParams(search);
  const existing = readStoredTracking();

  const clickId = firstNonEmpty(
    params.get("clickid"),
    params.get("rtkcid"),
    params.get("click_id"),
    params.get("rtk_click_id"),
    readCookie("rtkclickid"),
    readCookie("rtkcid"),
    readCookie("clickid"),
    existing.redtrack_click_id,
  );

  return {
    redtrack_click_id: clickId,
    utm_source: firstNonEmpty(params.get("utm_source"), existing.utm_source),
    utm_medium: firstNonEmpty(params.get("utm_medium"), existing.utm_medium),
    utm_campaign: firstNonEmpty(params.get("utm_campaign"), existing.utm_campaign),
    utm_term: firstNonEmpty(params.get("utm_term"), existing.utm_term),
    utm_content: firstNonEmpty(params.get("utm_content"), existing.utm_content),
  };
}

export function persistTracking(tracking: TrackingParams) {
  if (typeof window === "undefined") return;
  sessionStorage.setItem(TRACKING_STORAGE_KEY, JSON.stringify(tracking));
}

export function readStoredTracking(): TrackingParams {
  if (typeof window === "undefined") return { ...EMPTY_TRACKING };
  try {
    const raw = sessionStorage.getItem(TRACKING_STORAGE_KEY);
    if (!raw) return { ...EMPTY_TRACKING };
    const parsed = JSON.parse(raw) as Partial<TrackingParams>;
    return { ...EMPTY_TRACKING, ...parsed };
  } catch {
    return { ...EMPTY_TRACKING };
  }
}

export function captureAndStoreTracking() {
  const tracking = captureTrackingFromLocation();
  persistTracking(tracking);
  return tracking;
}
