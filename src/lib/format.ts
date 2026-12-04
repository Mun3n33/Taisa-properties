// Formatting helpers. Currency and units are decided here, in one place.
// To switch currency or area units later, change this file only.

const SQUARE_METRES_PER_ACRE = 4046.8564224;

// Up to three decimals, with no trailing zeros: 0.125 -> "0.125", 5 -> "5"
function trimNumber(value: number): string {
  return String(Math.round(value * 1000) / 1000);
}

/** 7500000 -> "KES 7,500,000" */
export function formatKes(amount: number): string {
  return `KES ${Math.round(amount).toLocaleString("en-US")}`;
}

/** 5 -> "5 acres", 1 -> "1 acre", 0.125 -> "0.125 acres" */
export function formatAcres(acres: number): string {
  return `${trimNumber(acres)} ${acres === 1 ? "acre" : "acres"}`;
}

/** 0.125 and 0.5 -> "0.125 to 0.5 acres"; equal values -> "0.25 acres" */
export function formatAcreRange(min: number, max: number): string {
  if (min === max) return formatAcres(min);
  return `${trimNumber(min)} to ${trimNumber(max)} acres`;
}

/** 5 -> "5 acres (about 20,234 m²)" */
export function formatArea(acres: number): string {
  const squareMetres = Math.round(acres * SQUARE_METRES_PER_ACRE);
  return `${formatAcres(acres)} (about ${squareMetres.toLocaleString("en-US")} m²)`;
}

/** Format a timestamp using Nairobi time and include its time-zone label. */
export function formatDateTime(value: string): string {
  return new Intl.DateTimeFormat("en-KE", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZone: "Africa/Nairobi",
    timeZoneName: "short",
  }).format(new Date(value));
}
