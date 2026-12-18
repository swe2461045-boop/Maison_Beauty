// Төслийн нийтлэг тохиргоо ба давтагддаг утгууд
export const APP_CONFIG = Object.freeze({
  name: 'MAISON BEAUTY STUDIO',
  phone: '+976 7700 1122',
  bookingStorageKey: 'mb-bookings',
  discountThreshold: 150000,
  discountRate: 0.1,
  depositRate: 0.3,
  minimumPhoneLength: 8,
});

export const BOOKING_TIMES = Object.freeze([
  '09:00', '10:00', '11:00', '12:00', '13:00',
  '14:00', '15:00', '16:00', '17:00',
]);

export const BOOKING_STATUSES = Object.freeze([
  'Хүлээгдэж буй', 'Баталгаажсан', 'Цуцалсан',
]);
