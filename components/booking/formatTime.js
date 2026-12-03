export function formatTime(time) {
  
  if (typeof time !== 'string') return time ?? '';

  const match = /^(\d{1,2}):(\d{2})(?::\d{2})?$/.exec(time.trim());
  if (!match) return time;

  const hour = Number(match[1]);
  const minute = Number(match[2]);
  if (hour > 23 || minute > 59) return time;

  return `${String(hour).padStart(2, '0')}:${match[2]}`;
}

export function addMinutesToTime(time, minutes) {
  if (typeof time !== 'string' || typeof minutes !== 'number' || !Number.isFinite(minutes)) return time;

  const match = /^(\d{1,2}):(\d{2})(?::\d{2})?$/.exec(time.trim());
  if (!match) return time;

  const hour = Number(match[1]);
  const minute = Number(match[2]);
  if (hour > 23 || minute > 59) return time;

  const totalMinutes = (hour * 60 + minute + minutes) % 1440;
  const normalizedMinutes = (totalMinutes + 1440) % 1440;
  const endHour = Math.floor(normalizedMinutes / 60);
  const endMinute = normalizedMinutes % 60;

  return `${String(endHour).padStart(2, '0')}:${String(endMinute).padStart(2, '0')}`;
}