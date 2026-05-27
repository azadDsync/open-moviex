export default function convertSecondToTime(second: number | null): string {
    if (!second) return '';

    let h = Math.floor(second / 3600); // Calculate hours
    let m = Math.floor((second - (h * 3600)) / 60); // Calculate minutes
    let s = Math.round(second - (h * 3600) - (m * 60)); // Calculate seconds

    // Format the result with two digits for hours, minutes, and seconds
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
}
