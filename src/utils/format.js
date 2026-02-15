/**
 * Format session date for display. Handles invalid or missing dates.
 */
export function formatSessionDate(isoString) {
  if (isoString == null || isoString === '') return '—';
  const d = new Date(isoString);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleDateString(undefined, {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}
