/**
 * Format date string from "MM/DD/YYYY" to "D Month YYYY".
 *
 * @param dateStr - Date string in US format ("MM/DD/YYYY").
 * @returns Human‑readable date or empty string if input is invalid.
 */
export function formatDate(dateStr: string): string {
    // ожидаем формат "MM/DD/YYYY"
    if (!dateStr) {
        return '';
    }
    const [month, day, year] = dateStr.split('/').map(Number);

    const months = [
        'January',
        'February',
        'March',
        'April',
        'May',
        'June',
        'July',
        'August',
        'September',
        'October',
        'November',
        'December',
    ];

    // month может быть NaN или выйти за границы массива
    if (!month || month < 1 || month > 12) {
        return '';
    }

    return `${day} ${months[month - 1]} ${year}`;
}

/**
 * Convert UNIX timestamp (seconds) to localized time string.
 *
 * @param timestamp - UNIX timestamp in seconds.
 * @returns Time string in "HH:MM" 12‑hour format or empty string for falsy values.
 */
export function formatTime(timestamp: number): string {
    if (!timestamp) return '';

    const date = new Date(timestamp * 1000); // UNIX → ms

    return date.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
    });
}

/**
 * Generate short random id based on timestamp and random part.
 *
 * @returns Unique id string.
 */
export function generateId(): string {
    return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

/**
 * Find enum key by its value.
 *
 * @param enumObj - Enum‑like object to search in.
 * @param value - Value to match against enum values.
 * @returns Matching enum key or undefined if not found.
 */
export function getEnumKeyByValue<T extends Record<string, string | number>>(
    enumObj: T,
    value: string | number,
): keyof T | undefined {
    return (Object.keys(enumObj) as Array<keyof T>).find((key) => enumObj[key] === value);
}
