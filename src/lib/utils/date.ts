/**
 * Safely parses a date string into a Date object.
 * Handles Safari's strict ISO 8601 requirement by replacing spaces with T.
 * Returns null if the date is invalid.
 */
export function safeDate(dateStr: string | null | undefined): Date | null {
    if (!dateStr) return null;
    
    // Attempt standard parse
    let date = new Date(dateStr);
    
    // Check if valid
    if (!isNaN(date.getTime())) return date;
    
    // Safari Fix: Replace space with T (e.g., "2023-01-01 12:00:00" -> "2023-01-01T12:00:00")
    if (typeof dateStr === 'string') {
        const isoStr = dateStr.replace(' ', 'T');
        date = new Date(isoStr);
        if (!isNaN(date.getTime())) return date;
    }
    
    return null;
}

/**
 * Formats a date string safely.
 * Returns "DRAFT" or fallback if invalid.
 */
export function formatDate(dateStr: string | null | undefined): string {
    const date = safeDate(dateStr);
    if (!date) return "DRAFT";
    
    try {
        return date.toISOString().split('T')[0];
    } catch {
        return "DRAFT";
    }
}
