// Real customer reviews for the home page. The section stays hidden until at least one is added.
// Only add reviews customers actually gave (for example from WhatsApp messages or Google), with their permission.
//
// Example:
//   { name: 'Amina', place: 'Nairobi, Kenya', text: 'Beautiful Fransawe, exactly like the video. Arrived in 5 days.', kind: 'Wholesale buyer' },
export const reviews: { name: string; place: string; text: string; kind?: string }[] = [];
