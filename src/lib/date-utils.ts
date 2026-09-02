/**
 * Utility functions for generating standard analytics date ranges.
 * 
 * We use a half-open interval for querying: [from, to)
 * meaning >= from AND < to.
 * 'to' represents the start of the next day after the end of the range.
 */

export function getDateRangePresets(preset: string, customFrom?: string, customTo?: string): { from: string; to: string } {
  const now = new Date();
  
  // Start of day in the server's local timezone. 
  // (Alternatively, this could be forced to a specific timezone if we used a library, 
  // but standard JS Date operates in the system local timezone which satisfies standard dashboard needs).
  const startOfDay = (date: Date) => new Date(date.getFullYear(), date.getMonth(), date.getDate());
  
  // Helper to add days
  const addDays = (date: Date, days: number) => new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
  
  let from: Date;
  let to: Date; // Exclusive (half-open)
  
  switch (preset) {
    case 'today':
      from = startOfDay(now);
      to = addDays(from, 1);
      break;
    case 'yesterday':
      from = addDays(startOfDay(now), -1);
      to = startOfDay(now);
      break;
    case 'last_7_days':
      from = addDays(startOfDay(now), -6); // 6 days ago + today = 7 days
      to = addDays(startOfDay(now), 1);
      break;
    case 'last_30_days':
      from = addDays(startOfDay(now), -29);
      to = addDays(startOfDay(now), 1);
      break;
    case 'last_90_days':
      from = addDays(startOfDay(now), -89);
      to = addDays(startOfDay(now), 1);
      break;
    case 'custom':
      if (customFrom && customTo) {
        const fromDate = new Date(customFrom);
        const toDate = new Date(customTo);
        // validate
        if (!isNaN(fromDate.getTime()) && !isNaN(toDate.getTime()) && fromDate <= toDate) {
          from = startOfDay(fromDate);
          to = addDays(startOfDay(toDate), 1); // include the end day fully
          break;
        }
      }
      // Fallback if custom dates are invalid or missing
      from = addDays(startOfDay(now), -29);
      to = addDays(startOfDay(now), 1);
      break;
    default:
      // Fallback default
      from = addDays(startOfDay(now), -29);
      to = addDays(startOfDay(now), 1);
  }
  
  return {
    from: from.toISOString(),
    to: to.toISOString()
  };
}

/**
 * Format a date string for display (e.g. "MMM DD, YYYY")
 */
export function formatDateForDisplay(isoString: string | null | undefined): string {
  if (!isoString) return "-";
  const date = new Date(isoString);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric"
  });
}

/**
 * Format a date string for time (e.g. "HH:MM AM")
 */
export function formatTimeForDisplay(isoString: string | null | undefined): string {
  if (!isoString) return "-";
  const date = new Date(isoString);
  return date.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit"
  });
}
