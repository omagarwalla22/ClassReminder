import { promises as fs } from 'fs';
import path from 'path';

const DATA_DIR = path.join(process.cwd(), 'data');
const TIMETABLE_FILE = path.join(DATA_DIR, 'timetable.json');
const SENTLOG_FILE = path.join(DATA_DIR, 'sent-log.json');

async function ensureFiles() {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try { await fs.access(TIMETABLE_FILE); } catch { await fs.writeFile(TIMETABLE_FILE, JSON.stringify({ classes: [] }, null, 2)); }
  try { await fs.access(SENTLOG_FILE); } catch { await fs.writeFile(SENTLOG_FILE, JSON.stringify({ entries: [] }, null, 2)); }
}

export async function readTimetable() {
  await ensureFiles();
  const raw = await fs.readFile(TIMETABLE_FILE, 'utf-8');
  const data = JSON.parse(raw);
  if (!Array.isArray(data.classes)) data.classes = [];
  return data;
}

export async function writeTimetable(data) {
  await ensureFiles();
  await fs.writeFile(TIMETABLE_FILE, JSON.stringify({ classes: data.classes || [] }, null, 2));
}

export async function readSentLog() {
  await ensureFiles();
  const raw = await fs.readFile(SENTLOG_FILE, 'utf-8');
  const data = JSON.parse(raw);
  if (!Array.isArray(data.entries)) data.entries = [];
  return data;
}

export async function writeSentLog(data) {
  await ensureFiles();
  await fs.writeFile(SENTLOG_FILE, JSON.stringify({ entries: data.entries || [] }, null, 2));
}
