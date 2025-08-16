import { readTimetable, readSentLog, writeSentLog } from '../services/storage.js';
import { nowInTZ, minutesFromHHMM } from '../utils/time.js';
import { sendReminderEmail } from '../services/email.js';

let intervalHandle = null;

export function startScheduler() {
  if (intervalHandle) return;
  console.log('[scheduler] starting (tick every 60s)');
  intervalHandle = setInterval(tick, 60 * 1000);
  setTimeout(tick, 1000);
}

export function stopScheduler() {
  if (!intervalHandle) return;
  clearInterval(intervalHandle);
  intervalHandle = null;
  console.log('[scheduler] stopped');
}

async function tick() {
  try {
    const { date, time, dayName } = nowInTZ();
    const nowMin = minutesFromHHMM(time);

    const data = await readTimetable();
    const classes = (data.classes || []).filter(c => c.enabled !== false && c.day === dayName);

    const toSend = classes.filter(c => {
      const startMin = minutesFromHHMM(c.startTime);
      return (startMin - nowMin) === 5;
    });

    if (toSend.length === 0) return;

    const log = await readSentLog();
    const sent = new Set(log.entries.map(e => `${e.date}:${e.classId}`));

    for (const cls of toSend) {
      const key = `${date}:${cls.id}`;
      if (sent.has(key)) continue;

      const recipient = cls.email || env.DEFAULT_RECIPIENT;
      if (!recipient) continue;

      const subject = `Reminder: ${cls.subject} at ${cls.startTime}`;
      const html = `
        <div>
          <p>Your class <strong>${cls.subject}</strong> starts at <strong>${cls.startTime}</strong> today (${dayName}).</p>
          ${cls.roomNo ? `<p>Room No: <strong>${cls.roomNo}</strong></p>` : ''}
          ${cls.faculty ? `<p>Faculty: ${cls.faculty}</p>` : ''}
          <p>— Class Timetable Reminder</p>
        </div>
      `;

      try {
        await sendReminderEmail({ to: recipient, subject, htmlContent: html });
        log.entries.push({ date, classId: cls.id, at: `${date} ${time}` });
        console.log(`[scheduler] email sent for class ${cls.subject} (${cls.id})`);
      } catch (err) {
        console.error('[scheduler] email error:', err?.response?.body || err.message || err);
      }
    }

    await writeSentLog(log);
  } catch (err) {
    console.error('[scheduler] tick error:', err);
  }
}
