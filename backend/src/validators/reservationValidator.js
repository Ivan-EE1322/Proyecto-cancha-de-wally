// La validación de formato y solapamiento se realiza en reservationController.js.
export const reservationRules = { date: 'YYYY-MM-DD', time: 'HH:mm', overlap: 'existing.start < new.end && existing.end > new.start' };
