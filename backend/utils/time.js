const TZ = process.env.TIMEZONE || 'Asia/Kolkata';

const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export function nowInTZ() {
  const fmt = new Intl.DateTimeFormat('en-CA', {
    timeZone: TZ,
    year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', hour12: false
  });
  const parts = Object.fromEntries(fmt.formatToParts(new Date()).map(p => [p.type, p.value]));
  const date = `${parts.year}-${parts.month}-${parts.day}`; // YYYY-MM-DD
  const time = `${parts.hour}:${parts.minute}`; // HH:mm
  const dayIndex = new Date(new Date().toLocaleString('en-US', { timeZone: TZ })).getDay();
  const dayName = DAYS[dayIndex];
  return { date, time, dayName };
}

export function isValidDay(d) { return DAYS.includes(d); }
export function isValidTime(t) { return /^([01]\d|2[0-3]):[0-5]\d$/.test(t); }

export function minutesFromHHMM(hhmm) {
  const [h, m] = hhmm.split(':').map(n => Number(n));
  return h * 60 + m;
}
