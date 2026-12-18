import { APP_CONFIG, BOOKING_TIMES } from '../config';

const ACTIVE_STATUSES = new Set(['Хүлээгдэж буй', 'Баталгаажсан']);

/** Validate user input before a booking is written to local storage. */
export function validateBooking(
  { service, person, date, time, name, phone },
  bookings = [],
) {
  if (![service, person, date, time, name].every((value) => String(value ?? '').trim())) {
    return 'Шаардлагатай бүх талбарыг бөглөнө үү.';
  }

  if (!/^\d{8}$/.test(String(phone ?? ''))) {
    return 'Утасны дугаар 8 оронтой байх ёстой.';
  }

  // Parse calendar dates explicitly to avoid accepting malformed dates.
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return 'Огноог зөв сонгоно уу.';
  }
  const selectedDate = new Date(`${date}T00:00:00`);
  const [year, month, day] = date.split('-').map(Number);
  if (
    Number.isNaN(selectedDate.getTime()) ||
    selectedDate.getFullYear() !== year ||
    selectedDate.getMonth() !== month - 1 ||
    selectedDate.getDate() !== day
  ) {
    return 'Огноо буруу байна.';
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  if (selectedDate < today) return 'Өнгөрсөн өдөр сонгох боломжгүй.';
  if (!BOOKING_TIMES.includes(time)) return 'Боломжит цагуудаас сонгоно уу.';

  const slotTaken = bookings.some((booking) =>
    booking.date === date &&
    booking.time === time &&
    booking.specialist === person &&
    ACTIVE_STATUSES.has(booking.status),
  );
  if (slotTaken) return 'Энэ цаг аль хэдийн захиалагдсан байна. Өөр цаг сонгоно уу.';

  return '';
}

export function safeReadStorage(key, fallback) {
  try {
    if (typeof window === 'undefined') return fallback;
    const saved = window.localStorage.getItem(key);
    if (!saved) return fallback;
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
}

export function safeWriteStorage(key, value) {
  try {
    if (typeof window === 'undefined') return false;
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.warn('LocalStorage-д хадгалах боломжгүй:', error);
    return false;
  }
}

export function getLocalDate(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function createBookingId() {
  return `MB-${Date.now().toString(36).toUpperCase()}`;
}

export const BOOKING_STORAGE_KEY = APP_CONFIG.bookingStorageKey;
