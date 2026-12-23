// Google Maps for the office cards (Contact and About). Keyless embed (q=...&output=embed)
// plus a plain "open in Google Maps" link for directions on phones.
export const mapEmbed = (q: string) => `https://maps.google.com/maps?q=${encodeURIComponent(q)}&z=15&output=embed`;
export const mapOpen = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
